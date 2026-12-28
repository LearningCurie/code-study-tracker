Object.assign(window.MATH_LESSONS, {
  "c:sample-spaces-events-and-the-axioms": {
    intro: "A sample space Ω lists all possible outcomes of an experiment. An event is a set of outcomes, such as all even die rolls. A probability measure assigns nonnegative weights to events, gives the whole space weight one, and adds weights of mutually exclusive events (events with no shared outcome).",
    formula: String.raw`P(A)\ge 0,\quad P(\Omega)=1,\quad P\Bigl(\bigcup_i A_i\Bigr)=\sum_i P(A_i)\quad(A_i\text{ pairwise disjoint})`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Derive inclusion-exclusion from the axioms and bound an intersection",
        problem: String.raw`In a trading model, $A$ is the event "stock X closes up today" with $P(A)=0.6$, and $B$ is "the index closes up" with $P(B)=0.7$. An interviewer asks: "Using only the axioms, derive $P(A\cup B)$. Then, knowing nothing about the dependence between the two events, what are the tightest possible bounds on $P(A\cap B)$ and on $P(A\cup B)$?"`,
        steps: [
          String.raw`Split the union into disjoint pieces: $A\cup B=A\,\sqcup\,(B\setminus A)$. The third axiom (additivity for disjoint events) gives $P(A\cup B)=P(A)+P(B\setminus A)$.`,
          String.raw`Split $B$ the same way: $B=(A\cap B)\,\sqcup\,(B\setminus A)$, so $P(B\setminus A)=P(B)-P(A\cap B)$. Substituting yields $$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$ The subtraction removes the overlap that $P(A)+P(B)$ counts twice.`,
          String.raw`Upper bound on the overlap. Since $A=(A\cap B)\sqcup(A\setminus B)$ and probabilities are nonnegative, $P(A\cap B)\le P(A)=0.6$. The same argument gives $P(A\cap B)\le P(B)=0.7$. The binding constraint is $P(A\cap B)\le 0.6$.`,
          String.raw`Lower bound on the overlap. A union is an event, so $P(A\cup B)\le 1$. Rearranging the formula gives $P(A\cap B)\ge P(A)+P(B)-1=0.6+0.7-1=0.3$. This is the Bonferroni (Frechet) lower bound.`,
          String.raw`Both endpoints are attainable. If $A\subseteq B$, the overlap is $0.6$ and $P(A\cup B)=0.7$. If $A\cup B=\Omega$, the overlap is $0.3$ and $P(A\cup B)=1$. So $0.3\le P(A\cap B)\le 0.6$ and $0.7\le P(A\cup B)\le 1$.`,
          String.raw`Sanity check: if the two events were independent, $P(A\cap B)=0.42$ and $P(A\cup B)=0.88$, both inside the allowed ranges.`
        ],
        result: String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$, with $P(A\cap B)\in[0.3,0.6]$ and $P(A\cup B)\in[0.7,1]$. Without a dependence assumption, marginal probabilities pin the joint probability only to an interval. The width of that interval is exactly the modeling freedom that a copula or correlation assumption has to fill in.`
      },
      {
        tag: "Real world · monitoring and reliability",
        title: "How often will five independent monitors raise at least one false alarm?",
        problem: "An on-call team runs 5 monitors. Each one raises a false alarm on a given day with probability $0.02$. A manager wants to know how often the on-call engineer will be paged by at least one false alarm. She asks for a quick upper bound she can trust even without an independence assumption, plus the exact figure when the monitors really are independent.",
        steps: [
          String.raw`Let $A_i$ be "monitor $i$ false-alarms today", $P(A_i)=0.02$. We want $P(A_1\cup\cdots\cup A_5)$.`,
          String.raw`Union bound. Inclusion-exclusion for two events gives $P(A\cup B)\le P(A)+P(B)$, because $P(A\cap B)\ge0$. Induction extends this to any finite or countable union, so $P\bigl(\bigcup_i A_i\bigr)\le\sum_iP(A_i)=5\times0.02=0.10$. This holds with no assumption about dependence.`,
          String.raw`Lower bound. A union contains each of its members, so the probability is at least $\max_iP(A_i)=0.02$. That value is reached if all monitors fire on exactly the same days.`,
          String.raw`Exact value under independence. Use the complement: no alarm at all has probability $0.98^5\approx0.9039$, so $$P(\text{at least one alarm})=1-0.98^5\approx0.0961.$$`,
          String.raw`The union bound is only $0.0039$ above the truth because the events are rare, so overlaps are tiny. Over a year, $0.0961\times365\approx35$ days with at least one false page.`
        ],
        result: "At most 10% of days (no assumptions), between 2% and 10% in general, and about 9.6% (roughly 35 days a year) under independence. The union bound is a safe budget for rare events. It becomes loose, and eventually exceeds 1, when you add many events or when events are not rare."
      }
    ],
    takeaway: "Counting favorable outcomes and dividing by the total works only when the individual outcomes are equally likely.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Union of two dice events without double counting",
        question: String.raw`Two fair dice are rolled. Let $A$ be "the sum is even" and $B$ be "the sum is at least 9". Compute $P(A\cup B)$ using inclusion-exclusion, and then confirm it with a complement count. What mistake gives $28/36$?`,
        hint: "Count the outcomes in A, in B and in both, then subtract the double-counted overlap. For the check, count the outcomes in neither event.",
        answer: [
          "The sample space has 36 equally likely ordered pairs. Even sums have 18 outcomes, so $P(A)=18/36$. Sums of 9, 10, 11, 12 can occur in $4+3+2+1=10$ ways, so $P(B)=10/36$.",
          String.raw`The overlap needs an even sum that is at least 9, so the sum is 10 (3 ways) or 12 (1 way). That gives $P(A\cap B)=4/36$.`,
          String.raw`Inclusion-exclusion: $P(A\cup B)=\tfrac{18}{36}+\tfrac{10}{36}-\tfrac{4}{36}=\tfrac{24}{36}=\tfrac23$.`,
          "Complement check: neither event happens when the sum is odd and at most 8, that is the sums 3, 5, 7 with $2+4+6=12$ outcomes. Then $1-12/36=24/36$, which matches.",
          "Adding $18/36+10/36=28/36$ forgets the overlap: the four outcomes with sums 10 and 12 were counted once in each event."
        ]
      },
      {
        tag: "Real world · experimentation",
        title: "Why 20 metrics make a false positive likely, and what Bonferroni buys",
        question: String.raw`An experiment dashboard tests 20 metrics, each at significance level $\alpha=0.05$, and in truth no metric moves. Assuming the tests are independent, what is the probability that at least one metric looks significant? What does the union bound say, and what per-test level keeps the overall false-positive probability at or below 5%?`,
        hint: "Use the complement for the exact value. For the guarantee, divide the overall budget evenly across tests and apply the union bound.",
        answer: [
          String.raw`Exact under independence: $1-0.95^{20}\approx1-0.3585=0.6415$. A team that checks 20 metrics will see a spurious win about 64% of the time.`,
          String.raw`The union bound gives $P\le20\times0.05=1.0$, which is true but useless here: with many events and a non-tiny $\alpha$ the bound becomes vacuous.`,
          String.raw`Bonferroni correction: test each metric at $\alpha/20=0.0025$. The union bound then guarantees $P(\text{any false positive})\le20\times0.0025=0.05$ with no independence assumption.`,
          String.raw`Under independence the exact rate at that level is $1-0.9975^{20}\approx0.0488$, so the correction is nearly tight.`,
          "The price is power: each individual test is now stricter (0.25% instead of 5%). Methods such as Holm's procedure or controlling the false discovery rate recover some of that power."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Why there is no uniform distribution on the positive integers",
        question: "An interviewer says: \"Pick a positive integer uniformly at random. What is the probability that it is even?\" Show that no such probability measure exists, explain why the same argument does not forbid a uniform draw from $[0,1]$, and say what the question should have specified.",
        hint: "Uniform means every integer gets the same probability c. Apply countable additivity to the whole space. Then ask why [0,1] is different.",
        answer: [
          String.raw`Suppose $P(\{n\})=c$ for every positive integer $n$. Countable additivity (the third axiom) gives $1=P(\mathbb N)=\sum_{n\ge1}c$. If $c=0$ the sum is 0. If $c>0$ the sum is infinite. Neither equals 1, so no such measure exists.`,
          String.raw`For $U\sim\text{Unif}[0,1]$, each point has probability 0, yet $P([0,1])=1$. This is consistent because additivity applies only to countably many disjoint events, and $[0,1]$ is an uncountable union of points. Probability 0 does not mean impossible: $0.5$ is a possible draw.`,
          String.raw`The "even" question has no answer until the distribution is stated. With $X\sim\text{Geometric}(1/2)$ on $\{1,2,\dots\}$, $P(X\text{ even})=\tfrac14+\tfrac1{16}+\cdots=\tfrac{1/4}{1-1/4}=\tfrac13$. A different distribution gives a different value. The "half the integers are even" intuition describes natural density, which is not a probability measure.`,
          "The trap is answering 1/2 immediately. A strong answer states the distribution, or points out that the question is ill-posed, and notes that the same issue appears in practice when someone says 'sample a random user' without naming a sampling frame."
        ]
      }
    ]
  },
  "c:counting-permutations-and-combinations": {
    intro: "If a choice can be made in stages, multiply the number of available options at each stage when those counts are fixed. A permutation counts ordered selections without repeats. A combination counts unordered selections, so divide by the number of orders of each selection. The factorial n! is the product of integers from 1 to n, with 0! = 1.",
    formula: String.raw`P(n,k)=\frac{n!}{(n-k)!},\qquad \binom nk=\frac{P(n,k)}{k!},\qquad 0\le k\le n`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Full house versus two pair in five-card poker",
        problem: "A dealer gives you 5 cards from a well-shuffled 52-card deck. An interviewer asks: \"What is the probability of a full house (three of one rank, two of another)? What is it for two pair? Which hand is more common, and by what factor? Explain the counting so that no hand is counted twice.\"",
        steps: [
          String.raw`The sample space is unordered five-card hands, each equally likely: $\binom{52}{5}=2{,}598{,}960$.`,
          String.raw`Full house, built in stages. Pick the rank of the triple (13 ways), pick which 3 of its 4 suits ($\binom43=4$), pick a different rank for the pair (12 ways), and pick 2 of its 4 suits ($\binom42=6$). The roles "triple" and "pair" are distinguishable, so the ranks are chosen in order. Total $13\cdot4\cdot12\cdot6=3744$.`,
          String.raw`$P(\text{full house})=3744/2{,}598{,}960\approx0.001441$, about 1 in 694.`,
          String.raw`Two pair. Choose the two paired ranks as an unordered set ($\binom{13}{2}=78$, because the two pairs play identical roles), choose suits for each pair ($\binom42^2=36$), then choose the fifth card from the 11 remaining ranks (44 cards, which prevents a full house or four of a kind). Total $78\cdot36\cdot44=123{,}552$.`,
          String.raw`$P(\text{two pair})=123{,}552/2{,}598{,}960\approx0.04754$.`,
          String.raw`The ratio is $123{,}552/3744=33$ exactly. A useful check: if you had used $\binom{13}{2}$ for the full-house ranks you would have undercounted by a factor of 2, since the ranks are not interchangeable.`
        ],
        result: String.raw`Full house $\approx0.144\%$, two pair $\approx4.75\%$, so two pair is exactly 33 times more common. The general method is stage-by-stage counting with a clear decision on ordered versus unordered choices: choose ordered when roles differ, unordered when they are symmetric.`
      },
      {
        tag: "Real world · A/B testing",
        title: "An exact permutation test by counting assignments",
        problem: "A product team runs a tiny pilot on 10 users, randomly assigning 5 to a new onboarding flow and 5 to the old one. Exactly 4 users in total convert, and all 4 of them were in the new flow. Is that surprising if the flow has no effect? Compute the exact one-sided probability by counting assignments, with no normal approximation.",
        steps: [
          String.raw`Under the null of no effect, which 4 users convert is fixed, and only the random assignment is up for grabs. Every choice of which 5 of the 10 users get the new flow is equally likely: $\binom{10}{5}=252$ assignments.`,
          String.raw`Count the assignments in which all 4 converters land in the new flow: choose all 4 converters ($\binom44=1$) and one of the 6 non-converters to fill the fifth slot ($\binom61=6$). That is $1\cdot6=6$ assignments.`,
          String.raw`One-sided probability: $6/252=1/42\approx0.0238$. This is the hypergeometric tail, and it is exactly Fisher's one-sided exact test.`,
          String.raw`Two-sided: the mirror outcome, all 4 converters in the old flow, also has 6 assignments. So the two-sided probability is $12/252\approx0.0476$.`,
          String.raw`Sanity check: all five possible splits of converters (4,0), (3,1), (2,2), (1,3), (0,4) have counts $6,\,60,\,120,\,60,\,6$, which sum to 252.`
        ],
        result: "The probability of seeing all 4 converters in the new flow by chance is about 2.4% (4.8% two-sided), just under the usual 5% bar. With 10 users that is weak evidence, but the counting argument makes no distributional assumption. For larger samples the number of assignments explodes, so practitioners sample random permutations instead (see the Monte Carlo lesson)."
      }
    ],
    takeaway: "Ask whether swapping two chosen items changes the outcome, and whether reuse is allowed, before choosing a formula.",
    practice: [
      {
        tag: "Real world · order allocation",
        title: "Splitting an order across strategies (stars and bars)",
        question: "A portfolio manager splits an order of 10 identical lots among 4 execution strategies. How many different allocations are there if any strategy may get zero lots? How many if every strategy must get at least one lot? Why is $4^{10}$ the wrong count?",
        hint: "Model each allocation as a row of 10 stars separated by 3 bars. For the second part, give each strategy one lot first.",
        answer: [
          String.raw`An allocation is determined by the positions of 3 separators among 10 stars. There are $10+3=13$ slots in the row, and we choose which 3 hold bars: $\binom{13}{3}=286$ allocations.`,
          String.raw`If each strategy needs at least one lot, hand each one a lot up front, leaving 6 lots to distribute freely: $\binom{6+3}{3}=\binom93=84$.`,
          "$4^{10}=1{,}048{,}576$ counts ordered assignments of 10 distinguishable lots to strategies. Here the lots are identical, so allocations that differ only by which lot went where are the same allocation.",
          String.raw`General rule: distributing $n$ identical items into $k$ bins gives $\binom{n+k-1}{k-1}$ allocations with zeros allowed, and $\binom{n-1}{k-1}$ with every bin nonempty. For $n=10,k=4$ the second formula is $\binom93=84$, matching.`
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "The hat-check problem and derangements",
        question: "Five traders each leave a different jacket at a coat check, and the jackets are returned in uniformly random order. What is the probability that nobody gets their own jacket? Derive it with inclusion-exclusion, and say what happens as the number of people grows.",
        hint: "Let A_i be the event that person i gets their own jacket. Count permutations fixing a given set of k people, and alternate signs.",
        answer: [
          String.raw`Total permutations: $5!=120$. For any chosen set of $k$ people, the number of permutations that fix them all is $(5-k)!$, and there are $\binom5k$ such sets.`,
          String.raw`Inclusion-exclusion: $$D_5=\sum_{k=0}^{5}(-1)^k\binom5k(5-k)!=120-120+60-20+5-1=44.$$`,
          String.raw`The probability is $44/120\approx0.3667$.`,
          String.raw`In general $D_n/n!=\sum_{k=0}^n(-1)^k/k!$, the partial sum of the series for $e^{-1}$. For $n=10$ the exact probability is $1{,}334{,}961/3{,}628{,}800\approx0.36788$, which already agrees with $1/e\approx0.367879$ to five digits.`,
          "The surprise is that the answer barely depends on the number of people: about a 63% chance that at least one person gets their own item, whether there are 5 or 5000 people. Candidates who guess that more people means a lower chance of a fixed point are wrong."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Random walks that never go negative (reflection principle)",
        question: String.raw`A fair $\pm1$ random walk $S_k$ starts at $0$ and takes 10 steps. What is the probability that it never goes below zero, $S_k\ge0$ for all $k\le10$? Count the paths with the reflection principle and show why the answer equals $P(S_{10}=0)$.`,
        hint: "For paths ending at k, subtract the paths that touch -1. Reflect the part of such a path before its first touch of -1 to turn it into a path ending elsewhere.",
        answer: [
          String.raw`There are $2^{10}=1024$ equally likely paths. A path ending at height $k\ge0$ has $(10+k)/2$ up-steps, so there are $\binom{10}{(10+k)/2}$ such paths in total.`,
          String.raw`Bad paths (ones that touch $-1$) ending at $k$: reflect the segment before the first touch of $-1$ across the level $-1$. This maps them one-to-one onto all paths from $-2$ to $k$, equivalently onto paths from $0$ to $k+2$. There are $\binom{10}{(10+k)/2+1}$ of them.`,
          String.raw`Good paths ending at $k$: $\binom{10}{(10+k)/2}-\binom{10}{(10+k)/2+1}$. For $k=0,2,4,6,8,10$ this gives $42,\,90,\,75,\,35,\,9,\,1$.`,
          String.raw`The sum is $42+90+75+35+9+1=252$, which equals $\binom{10}{5}$ because the differences telescope. So the probability is $252/1024\approx0.2461$.`,
          String.raw`That equals $P(S_{10}=0)=\binom{10}{5}/2^{10}$. In general the chance that the first $2n$ steps stay nonnegative is $\binom{2n}{n}/4^n\approx1/\sqrt{\pi n}$ (here $0.252$ against $0.246$), so it decays slowly. The trap is to expect something exponentially small, but avoiding the negative half-line is only polynomially unlikely.`
        ]
      }
    ]
  },
  "c:conditional-probability": {
    intro: "Conditioning means calculating inside a smaller sample space. Once you know B occurred, keep only outcomes in B and rescale their probabilities so they sum to one. The vertical bar in P(A | B) reads given B.",
    formula: String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)}\quad(P(B)>0),\qquad P(A\cap B)=P(B)P(A\mid B)`,
    visual: {kind:"flow",steps:["All 100 orders","Keep 40 express orders","Count 10 late: 10/40"],caption:"Conditioning changes the reference group before the probability is calculated."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "The two-children puzzle with a weekday twist",
        problem: "A family has two children. An interviewer tells you, truthfully: \"At least one of my children is a boy born on a Tuesday.\" Assuming sex and birthday are independent and uniform, what is the probability that both children are boys? Compare with the answers when you only know \"at least one is a boy\" and when you know \"the older child is a boy\".",
        steps: [
          String.raw`Each child is one of $2\times7=14$ equally likely types (sex, weekday). The ordered pair of children has $14^2=196$ equally likely outcomes.`,
          "Condition event $A$: at least one child is a Tuesday boy. Use the complement: $P(A^c)=(13/14)^2$, so $P(A)=1-169/196=27/196$.",
          String.raw`Event $A\cap\{\text{both boys}\}$: both children are boys ($7\times7=49$ weekday pairs) and at least one is on Tuesday. Remove pairs with no Tuesday: $6\times6=36$. That leaves $13$ outcomes, so the probability is $13/196$.`,
          String.raw`Divide: $$P(\text{both boys}\mid A)=\frac{13/196}{27/196}=\frac{13}{27}\approx0.481.$$`,
          String.raw`Compare. With only "at least one is a boy", the outcomes $\{BB,BG,GB\}$ are equally likely, so the answer is $1/3$. With "the older one is a boy", only the other child is uncertain, so it is $1/2$.`,
          "The more specific the information identifies a particular child, the closer the answer moves to $1/2$. The Tuesday detail makes it nearly possible to point at one child, which pushes $1/3$ up to $13/27$."
        ],
        result: String.raw`$13/27\approx0.481$, versus $1/3$ and $1/2$ for the coarser statements. The lesson is that the conditioning event must be written precisely: the same English sentence can describe different sets of outcomes, and a conditional probability is the share of the conditioning set that satisfies the target event.`
      },
      {
        tag: "Real world · subscription churn",
        title: "Read a two-way table in both directions",
        problem: String.raw`A SaaS company has 10,000 users: 6,000 on Free, 3,000 on Pro and 1,000 on Enterprise. Last quarter 900 Free, 240 Pro and 40 Enterprise users churned. A manager says "most churners are Free users, so Free must have the worst retention problem." Compute $P(\text{churn}\mid\text{plan})$ and $P(\text{plan}\mid\text{churn})$ and say what each supports.`,
        steps: [
          String.raw`Totals: $900+240+40=1180$ churned users, so $P(\text{churn})=1180/10{,}000=0.118$.`,
          "Churn rate within each plan (condition on the plan, divide by plan size): Free $900/6000=0.15$, Pro $240/3000=0.08$, Enterprise $40/1000=0.04$.",
          String.raw`Plan mix among churners (condition on churn, divide by 1180): Free $900/1180\approx0.763$, Pro $240/1180\approx0.203$, Enterprise $40/1180\approx0.034$.`,
          String.raw`These are different conditional probabilities. $P(\text{Free}\mid\text{churn})=0.763$ is large mainly because Free is 60% of the user base, not only because Free churns a lot.`,
          String.raw`Check using the formula $P(A\mid B)=P(A\cap B)/P(B)$: $P(\text{Free}\cap\text{churn})=900/10{,}000=0.09$, divided by $P(\text{churn})=0.118$ gives $0.763$, while dividing by $P(\text{Free})=0.6$ gives $0.15$.`,
          String.raw`Bayes' rule links the two directions: $P(\text{Free}\mid\text{churn})=P(\text{churn}\mid\text{Free})\,P(\text{Free})/P(\text{churn})=0.15\times0.6/0.118\approx0.763$. The prior share of the plan multiplies the within-plan rate, which is why a big segment dominates the churner mix.`
        ],
        result: String.raw`Free users churn at 15%, versus 8% for Pro and 4% for Enterprise, so Free does have the worst retention, but the 76% share of churners overstates it because of base size. Use the within-plan rate $P(\text{churn}\mid\text{plan})$ to compare risk, and the mix $P(\text{plan}\mid\text{churn})$ to decide where the volume of lost users comes from.`
      }
    ],
    takeaway: "The event after the bar determines the denominator; swapping the two events usually changes the answer.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Two aces: which information did you actually receive?",
        question: "You are dealt 2 cards from a standard deck. (a) Given that at least one is an ace, what is the probability that both are aces? (b) Given that one of them is the ace of spades, what is the probability that both are aces? Explain why the answers differ.",
        hint: "Count two-card hands. In (a) the conditioning set is all hands with at least one ace. In (b) it is only the hands that contain the ace of spades.",
        answer: [
          String.raw`There are $\binom{52}{2}=1326$ two-card hands. Hands with both aces: $\binom42=6$, so $P(\text{both})=6/1326=1/221$.`,
          String.raw`(a) Hands with at least one ace: $1-\binom{48}{2}/\binom{52}{2}=1-1128/1326=198/1326$. Therefore $P(\text{both}\mid\ge1\text{ ace})=6/198=1/33\approx0.0303$.`,
          String.raw`(b) Hands containing the ace of spades: 51 (the spade paired with any other card). Of those, 3 pair it with another ace, so the probability is $3/51=1/17\approx0.0588$.`,
          "The answers differ because the two statements describe different conditioning sets. 'At least one ace' keeps 192 one-ace hands against 6 two-ace hands. Naming the ace of spades keeps only 48 one-ace hands (the spade plus a non-ace) against 3 two-ace hands, because it removes every hand whose only ace has another suit.",
          "Interviewers use this to test whether you restate the information as a precise set of outcomes before computing."
        ]
      },
      {
        tag: "Real world · experimentation",
        title: "Simpson's paradox in an A/B comparison",
        question: "Two ranking variants are compared on success rate. On easy queries A succeeds on 81 of 87 and B on 234 of 270. On hard queries A succeeds on 192 of 263 and B on 55 of 80. Compute each variant's rate within each segment and overall. Which variant is better, and what adjustment gives a fair comparison?",
        hint: "Compute four segment rates and two pooled rates. Then compare the segment mix each variant received.",
        answer: [
          String.raw`Easy: A $81/87\approx93.1\%$, B $234/270\approx86.7\%$. Hard: A $192/263\approx73.0\%$, B $55/80=68.75\%$. A wins both segments.`,
          String.raw`Pooled: A $273/350=78.0\%$, B $289/350\approx82.6\%$. B wins overall. That reversal is Simpson's paradox.`,
          String.raw`The cause is the segment mix: B was served 270 easy and 80 hard queries, while A was served 87 easy and 263 hard. Overall rate is a weighted average, $P(\text{success})=\sum_sP(\text{success}\mid s)P(s)$, and the two variants had different weights $P(s)$.`,
          String.raw`Standardize to a common mix, for example the pooled mix of 357 easy and 343 hard queries. A gets $(357\times0.931+343\times0.730)/700\approx83.3\%$ and B gets $(357\times0.867+343\times0.6875)/700\approx77.9\%$, so A is better.`,
          "Conclusion: segment rates, weighted by a common mix, answer the causal question when the segment drives both assignment and outcome. The robust fix is randomization, which makes the segment mix equal in expectation in both arms."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Monty Hall when the host does not know where the car is",
        question: "In the classic game you pick door 1 of 3, the host (who knows where the car is) opens a goat door and offers a switch. Show that switching wins with probability $2/3$. Now suppose the host forgot where the car is, opens one of the other two doors at random, and it happens to show a goat. Does switching still win with probability $2/3$?",
        hint: "Write down the full joint probabilities of (car location, door opened) and condition on the observed event, not on a verbal summary of it.",
        answer: [
          "Knowing host: the pick is right with probability $1/3$, and the host's move reveals nothing about that. So staying wins $1/3$ and switching wins $2/3$. With 100 doors and 98 goats opened, switching would win $99/100$.",
          String.raw`Ignorant host: let the car be behind your door with probability $1/3$. In that case any door the host opens is a goat, so $P(\text{goat shown}\cap\text{car is yours})=\tfrac13\cdot1=\tfrac13$.`,
          String.raw`If the car is behind one of the other two doors (probability $2/3$), the host opens the car's door half the time, so $P(\text{goat shown}\cap\text{car elsewhere})=\tfrac23\cdot\tfrac12=\tfrac13$.`,
          String.raw`Conditioning on a goat being shown: $P(\text{stay wins})=\dfrac{1/3}{1/3+1/3}=\dfrac12$ and so switching wins with probability $1/2$ as well. (A simulation of 400,000 games with a random host gave $50.1\%$ for staying among the games where a goat was shown.)`,
          "The point is that the host's procedure belongs to the model. In the knowing-host case the host's action is uninformative about your pick; in the random-host case the 'goat shown' event is evidence against the car being elsewhere, and that evidence exactly cancels the advantage of switching."
        ]
      }
    ]
  },
  "c:bayes-rule": {
    intro: "Bayes’ rule reverses the direction of a conditional probability. The prior is the probability of the hypothesis before observing data, the likelihood is the probability of the observation under that hypothesis, and the posterior is the updated probability after observing it. The denominator is the overall probability of the observation.",
    formula: String.raw`P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E\mid H)P(H)+P(E\mid H^c)P(H^c)}`,
    visual: {kind:"flow",steps:["Split into fraud and legitimate","Apply each group’s alert rate","Compare 8 true alerts with all 107"],caption:"Natural frequencies make the denominator and the base rate visible."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "The mystery coin: update on ten straight heads",
        problem: "A bag holds 1000 coins. One is double-headed and the other 999 are fair. You draw one coin at random, flip it 10 times, and see 10 heads. An interviewer asks: \"What is the probability that this is the double-headed coin? What is the probability that the next flip is heads? How many straight heads would you need to be 99% sure?\"",
        steps: [
          String.raw`Define the hypothesis $H$ = "double-headed". The prior is $P(H)=1/1000$. The data $E$ are 10 heads. Likelihoods: $P(E\mid H)=1$ and $P(E\mid H^c)=2^{-10}=1/1024$.`,
          String.raw`Apply Bayes' rule with the law of total probability in the denominator: $$P(H\mid E)=\frac{1\cdot\frac1{1000}}{1\cdot\frac1{1000}+\frac1{1024}\cdot\frac{999}{1000}}=\frac{1024}{1024+999}=\frac{1024}{2023}\approx0.5062.$$`,
          "The odds form makes this faster. Prior odds are $1:999$, and the likelihood ratio is $1/2^{-10}=1024$, so posterior odds are $1024:999$. Each head multiplies the odds by 2.",
          String.raw`Next flip. Condition on the two cases and weight by the posterior: $P(\text{heads})=0.5062\times1+0.4938\times0.5\approx0.7531$.`,
          String.raw`For 99% we need posterior odds of at least $99:1$. After $k$ heads the odds are $2^k/999$, so we need $2^k\ge98{,}901$. Since $2^{16}=65{,}536$ is not enough and $2^{17}=131{,}072$ is, $k=17$ heads give $131072/132071\approx0.9924$.`
        ],
        result: "After 10 heads the coin is double-headed with probability about 50.6%, the next flip is heads with probability about 75.3%, and it takes 17 straight heads to reach 99%. A strong prior against (1 in 1000) is overcome by evidence that is $2^{10}$ times more likely under the alternative, so the posterior sits at roughly even odds."
      },
      {
        tag: "Real world · fraud detection",
        title: "Why a 90%-sensitive detector with a 1% false-positive rate is mostly wrong",
        problem: "A payment fraud detector catches 90% of fraudulent transactions and wrongly flags 1% of legitimate ones. Fraud occurs in 0.2% of transactions. A product manager sees \"90% accurate\" and wants to auto-block every flagged transaction. For one million transactions, how many are flagged, what fraction of flagged ones are truly fraud, and what happens if a second, independent detector with the same quality also flags the transaction?",
        steps: [
          String.raw`Expected counts per million. Fraud: $0.002\times10^6=2000$. Legitimate: $998{,}000$. True positives: $0.9\times2000=1800$. False positives: $0.01\times998{,}000=9980$.`,
          String.raw`Flagged total: $1800+9980=11{,}780$. Precision (positive predictive value) is $$P(\text{fraud}\mid\text{flag})=\frac{0.9\times0.002}{0.9\times0.002+0.01\times0.998}=\frac{1800}{11780}\approx0.1528.$$`,
          "So about 85% of blocked customers are legitimate. The reason is the base rate: the small false-positive rate is applied to a huge legitimate population, which outnumbers the fraud base by 499 to 1.",
          String.raw`Accuracy hides this: the detector makes $200+9980=10{,}180$ errors per million, an accuracy of $98.98\%$, which is worse than the 99.8% of a model that never flags anything.`,
          String.raw`Second independent detector. Posterior odds after the first flag are $0.1528/0.8472\approx0.1804$. A second flag with likelihood ratio $0.9/0.01=90$ multiplies the odds by 90, giving $16.23$, a probability of $16.23/17.23\approx0.942$.`
        ],
        result: "About 11,780 flagged per million, of which only 15.3% are fraud. Two independent flags lift the precision to about 94%. The decision rule should be \"block only when posterior fraud probability exceeds the cost-based threshold\", with lower-confidence cases sent to step-up verification. The independence assumption in the last step is strong: correlated detectors that share features give a smaller boost."
      }
    ],
    takeaway: "A high detection rate does not imply a high probability that an alert is correct, particularly when the underlying event is rare.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Which die was it? A posterior over five dice",
        question: "A bag contains one each of a 4-sided, 6-sided, 8-sided, 12-sided and 20-sided fair die. You draw one die at random and roll it, getting a 7. What is the posterior probability for each die, and what is the probability that a second roll of the same die exceeds 8?",
        hint: "Dice that cannot show a 7 have likelihood zero. For the others the likelihood is one over the number of sides. For the second roll, average over the posterior.",
        answer: [
          "The prior is $1/5$ for each die. The likelihood of rolling a 7 is $0$ for the d4 and d6, and $1/8$, $1/12$, $1/20$ for the d8, d12 and d20.",
          String.raw`The unnormalized weights are proportional to $\tfrac18,\tfrac1{12},\tfrac1{20}=\tfrac{15}{120},\tfrac{10}{120},\tfrac{6}{120}$, which sum to $31/120$. The posteriors are $15/31\approx0.484$ (d8), $10/31\approx0.323$ (d12) and $6/31\approx0.194$ (d20).`,
          String.raw`A second roll exceeds 8 with probability 0 on the d8, $4/12$ on the d12 and $12/20$ on the d20. Weighting by the posterior: $\tfrac{10}{31}\cdot\tfrac13+\tfrac6{31}\cdot\tfrac35=\tfrac{104}{465}\approx0.2237$.`,
          "A trap is to use the prior (1/5 each) for the second roll, or to keep the d4 and d6 in play. The small dice are eliminated, so the larger dice get relatively more weight, but the d20 still has the smallest posterior because it spreads probability over many unseen faces."
        ]
      },
      {
        tag: "Real world · spam filtering",
        title: "A good filter after the spam rate changes",
        question: String.raw`A filter uses the word "free", which appears in 40% of spam and in 2% of legitimate email. When it was trained, 30% of email was spam. After a clean-up campaign only 1% of email is spam. What is $P(\text{spam}\mid\text{"free"})$ before and after the change, and what does this say about reusing a trained classifier?`,
        hint: "Same likelihoods, different priors. Compute with Bayes' rule twice, or work with odds: posterior odds are prior odds times the likelihood ratio.",
        answer: [
          "The likelihood ratio is $0.40/0.02=20$ in both cases, because it depends only on how each class generates the word.",
          String.raw`Training prior $0.3$: $\dfrac{0.3\times0.4}{0.3\times0.4+0.7\times0.02}=\dfrac{0.12}{0.134}\approx0.8955$.`,
          String.raw`New prior $0.01$: $\dfrac{0.01\times0.4}{0.01\times0.4+0.99\times0.02}=\dfrac{0.004}{0.0238}\approx0.168$. In odds: $(1/99)\times20=0.202$, which corresponds to probability $0.168$.`,
          "The same evidence is now much weaker because the prior moved. If the prior changes in production (label shift), the classifier's probabilities are miscalibrated even though its likelihoods are fine. The fix is to reweight the prior, for example by multiplying the odds by new prior odds over old prior odds, or to recalibrate on fresh labeled data."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Is five up days in a row a momentum signal?",
        question: "Suppose 80% of stocks are driftless (up probability $0.5$ each day) and 20% have momentum (up probability $0.6$ each day), independently across days. A stock closes up 5 days in a row. What is the posterior probability that it has momentum, and what is the probability it is up tomorrow? How sensitive is this to the 20% prior?",
        hint: "Compute the likelihood of five ups under each type, find the posterior, then average the next-day up probabilities with posterior weights. Do not plug in 0.6.",
        answer: [
          "Likelihoods: $0.5^5=0.03125$ for driftless and $0.6^5=0.07776$ for momentum, a likelihood ratio of $2.49$.",
          String.raw`Posterior: $\dfrac{0.2\times0.07776}{0.2\times0.07776+0.8\times0.03125}=\dfrac{0.015552}{0.040552}\approx0.3835$.`,
          String.raw`Predictive probability of an up day: $0.3835\times0.6+0.6165\times0.5\approx0.5384$. Plugging in $0.6$ would overstate it, since the stock is still more likely driftless than not.`,
          String.raw`Sensitivity: with a 1% prior on momentum the posterior is $0.0007776/(0.0007776+0.0309375)\approx0.0245$, and the predictive probability is only about $0.5025$. The conclusion hinges on the prior, because a likelihood ratio of 2.5 cannot overturn a 99:1 prior.`,
          String.raw`A common trap is to say 'five ups has probability 3%, so it is significant'. That is $P(\text{data}\mid\text{driftless})$, not $P(\text{driftless}\mid\text{data})$, which is 61.6% here. Also, among thousands of stocks, runs of five ups occur by chance for about 3% of the driftless ones.`
        ]
      }
    ]
  },
  "c:the-law-of-total-probability": {
    intro: "A partition divides all outcomes into nonoverlapping groups. To find the overall event rate, multiply each group’s event rate by the probability of being in that group and add. This is a weighted average, not an average across group names.",
    formula: String.raw`P(A)=\sum_i P(A\mid B_i)P(B_i),\qquad \bigcup_i B_i=\Omega,\quad B_i\cap B_j=\varnothing\ (i\ne j)`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Symmetry versus conditioning: the second card is an ace",
        problem: "Two cards are dealt in order from a shuffled deck. An interviewer asks: \"What is the probability that the second card is an ace? Compute it by conditioning on the first card, and then explain why the answer equals the probability for the first card. Does the same thing hold for a Polya urn with 3 red and 2 blue balls, where each drawn ball is returned together with one more ball of the same color?\"",
        steps: [
          "Partition on the first card: it is an ace (probability $4/52$) or not (probability $48/52$). These two events are disjoint and cover the space, so they form a valid partition.",
          String.raw`Given an ace first, 3 aces remain among 51 cards. Given a non-ace first, all 4 aces remain among 51 cards. Then $$P(\text{2nd ace})=\frac{4}{52}\cdot\frac{3}{51}+\frac{48}{52}\cdot\frac{4}{51}=\frac{12+192}{2652}=\frac{1}{13}.$$`,
          "This equals $4/52=1/13$, the probability for the first card. The reason is symmetry: before looking at anything, every position in a shuffled deck is equally likely to hold any given card, so no position is special.",
          "Polya urn. Partition on the first draw. Red first (probability $3/5$): the urn now has 4 red and 2 blue, so the second draw is red with probability $4/6$. Blue first (probability $2/5$): 3 red and 3 blue, giving $3/6$.",
          String.raw`Total: $\tfrac35\cdot\tfrac46+\tfrac25\cdot\tfrac36=\tfrac{12+6}{30}=\tfrac35$. Again the second draw has the same marginal probability as the first.`
        ],
        result: "The answers are $1/13$ and $3/5$. Marginal probabilities of later draws equal those of the first draw in both cases because the sequences are exchangeable (permuting positions does not change the joint distribution), even though the draws are far from independent. Conditioning on the first outcome plus the law of total probability gives the same result without needing the symmetry argument."
      },
      {
        tag: "Real world · product analytics",
        title: "Overall conversion is a weighted average of segment rates",
        problem: "An e-commerce site gets 50% of its visitors from desktop web, 35% from mobile web and 15% from the app. Conversion rates are 3%, 2% and 5% respectively. (a) What is the overall conversion rate? (b) Next quarter marketing shifts the traffic mix to 30%, 40% and 30%, with no change in any segment's rate. What is the new overall rate, and why did it change? (c) Among converting visitors, what share came from mobile web?",
        steps: [
          "Treat the traffic source as a partition $B_1,B_2,B_3$ with weights $0.50,0.35,0.15$ that sum to 1.",
          String.raw`(a) $P(\text{convert})=\sum_iP(\text{convert}\mid B_i)P(B_i)=0.03(0.50)+0.02(0.35)+0.05(0.15)=0.015+0.007+0.0075=0.0295$, which is 2.95%.`,
          "(b) New mix: $0.03(0.30)+0.02(0.40)+0.05(0.30)=0.009+0.008+0.015=0.032$, which is 3.20%. Every segment rate is unchanged, but the mix moved toward the app, the highest-converting segment, so the overall rate went up by $0.25$ percentage points.",
          String.raw`(c) By Bayes' rule on the same partition: $P(\text{mobile}\mid\text{convert})=\dfrac{0.02\times0.35}{0.0295}=\dfrac{0.007}{0.0295}\approx0.237$. Desktop gives $0.508$ and app $0.254$, which sum to 1.`,
          "Sanity check: the overall rate must lie between the lowest and highest segment rates (2% and 5%), and each weighted result does.",
          "Decompose the change in the overall rate as the sum of (change in weight) times (segment rate): $(-0.20)(0.03)+(+0.05)(0.02)+(+0.15)(0.05)=-0.006+0.001+0.0075=+0.0025$, matching $0.032-0.0295$. The app's growing share accounts for almost all of it."
        ],
        result: "Overall conversion is 2.95% now and 3.20% after the mix shift, with no segment improving. Metrics that are mixtures of segments can move purely because the mix moved, so dashboards should show segment-level rates, or a mix-adjusted metric, before anyone credits a product change."
      }
    ],
    takeaway: "Stable subgroup rates can hide a changing overall rate if the subgroup proportions shift.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Two flips of a coin of unknown bias",
        question: String.raw`A coin is chosen at random from two: one fair, and one with $P(\text{heads})=0.8$. You flip the chosen coin twice. What is $P(H_1)$, $P(H_1\cap H_2)$ and $P(H_2\mid H_1)$? Explain why the flips are not independent even though each coin's flips are.`,
        hint: "Condition on which coin was chosen, then sum over the two coins. The flips are independent only given the coin.",
        answer: [
          "Partition on the coin: $P(H_1)=0.5(0.5)+0.5(0.8)=0.65$.",
          String.raw`Both heads: $P(H_1\cap H_2)=0.5(0.5^2)+0.5(0.8^2)=0.125+0.32=0.445$.`,
          String.raw`So $P(H_2\mid H_1)=0.445/0.65\approx0.6846$. This is larger than $P(H_2)=0.65$, so the first head is evidence for the biased coin. Check by updating: $P(\text{biased}\mid H_1)=0.5(0.8)/0.65\approx0.615$, and then $P(H_2\mid H_1)=0.385(0.5)+0.615(0.8)\approx0.6846$.`,
          String.raw`Independence given the coin does not imply independence overall: $P(H_1\cap H_2)=0.445\ne P(H_1)P(H_2)=0.4225$. The hidden coin is a common cause, and mixing over it creates positive dependence. This is the structure behind Bayesian updating, mixture models and de Finetti's theorem.`
        ]
      },
      {
        tag: "Real world · LLM evaluation",
        title: "A benchmark score depends on the difficulty mix",
        question: "A model scores 95% on easy questions, 70% on medium and 20% on hard. A benchmark has 60% easy, 30% medium and 10% hard questions. A new benchmark is 20% easy, 40% medium and 40% hard. Compute the model's score on each and the share of hard questions among its errors on the first benchmark.",
        hint: "Weight each difficulty level's accuracy by its share of the benchmark. For the error share, use Bayes' rule with the error rates.",
        answer: [
          "First benchmark: $0.60(0.95)+0.30(0.70)+0.10(0.20)=0.57+0.21+0.02=0.80$.",
          "Second benchmark: $0.20(0.95)+0.40(0.70)+0.40(0.20)=0.19+0.28+0.08=0.55$. Same model, same per-level accuracy, a 25-point drop in headline score.",
          String.raw`Error rates are $5\%$, $30\%$, $80\%$. On the first benchmark, $P(\text{error})=0.20$ and $P(\text{hard}\mid\text{error})=\dfrac{0.10\times0.80}{0.20}=0.40$: hard questions are 10% of the set and 40% of the mistakes.`,
          "Comparing two models on different benchmarks, or the same model across releases of a benchmark, requires holding the mix fixed or reporting per-level scores with confidence intervals. This mix effect is also why leaderboard numbers are hard to compare across papers."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Gambler's ruin by first-step conditioning",
        question: "A trader starts with 5 units and bets 1 unit per round, winning with probability $p=0.45$ and losing otherwise, until the account reaches 10 (success) or 0 (ruin). What is the probability of reaching 10? Derive the formula by conditioning on the first bet and compare with the fair game $p=0.5$.",
        hint: "Let h_k be the success probability from k units. Condition on the first round to get a linear recurrence, and solve with boundary values h_0=0, h_10=1.",
        answer: [
          String.raw`The law of total probability on the first round gives $h_k=p\,h_{k+1}+q\,h_{k-1}$ for $1\le k\le9$, with $q=1-p$, $h_0=0$ and $h_{10}=1$.`,
          String.raw`The characteristic equation $p x^2-x+q=0$ has roots $x=1$ and $x=r=q/p$. So $h_k=A+B\,r^k$. The boundaries $h_0=0$ and $h_{10}=1$ give $h_k=\dfrac{1-r^k}{1-r^{10}}$ for $r\ne1$.`,
          String.raw`Here $r=0.55/0.45=11/9\approx1.2222$, $r^5\approx2.7274$ and $r^{10}\approx7.4385$. So $h_5=\dfrac{1-2.7274}{1-7.4385}\approx0.2683$.`,
          "For $p=0.5$ the roots coincide and the solution is linear: $h_k=k/10$, so $h_5=0.5$.",
          "A 5-point edge against the trader cuts the success probability from 50% to about 27%, because the small negative drift compounds over many rounds. The trap is to assume a 45% win rate gives a 45% chance of reaching the goal."
        ]
      }
    ]
  },
  "c:independence-and-conditional-independence": {
    intro: "Two events are independent if knowing one occurred does not change the probability of the other. Conditional independence asks the same question after restricting to a known group. For random variables, independence means the product rule holds for every choice of events defined by the variables.",
    formula: String.raw`P(A\cap B)=P(A)P(B),\qquad P(A\cap B\mid C)=P(A\mid C)P(B\mid C)\quad(P(C)>0)`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Which dice events are independent?",
        problem: "Roll two fair dice. Let $A$ be \"the sum is 7\", $B$ be \"the first die shows 3\" and $C$ be \"the sum is 8\". An interviewer asks: \"Check which of the pairs $(A,B)$ and $(C,B)$ are independent by computing probabilities. Why is a sum of 7 special, and does independence of two events tell you that learning one is useless for prediction?\"",
        steps: [
          "Basic probabilities on 36 equally likely outcomes: $P(A)=6/36=1/6$, $P(B)=6/36=1/6$, $P(C)=5/36$.",
          String.raw`Pair $(A,B)$: $A\cap B$ is the single outcome $(3,4)$, so $P(A\cap B)=1/36=P(A)P(B)$. These two events are independent.`,
          String.raw`Pair $(C,B)$: $C\cap B$ is the single outcome $(3,5)$, so $P(C\cap B)=1/36$ while $P(C)P(B)=5/216\approx0.0231<0.0278$. Not independent. Equivalently, $P(C\mid B)=1/6$ differs from $P(C)=5/36\approx0.139$.`,
          String.raw`Why 7? Whatever the first die shows, exactly one value of the second die produces a sum of 7, so $P(A\mid\text{first}=j)=1/6$ for all $j$. For a sum of 8 the first die cannot be 1, so the first die carries information about $C$. A sum of 7 is the only sum reachable from every first-die value.`,
          "Independence is a property of a specific pair of events: knowing the first die is 3 leaves the chance of a sum of 7 at $1/6$, but it does change the chance of a sum of 8 (from $5/36$ to $1/6$)."
        ],
        result: String.raw`$A$ and $B$ are independent, $C$ and $B$ are not. Independence means $P(A\cap B)=P(A)P(B)$ (equivalently $P(A\mid B)=P(A)$) for the specific events, and it can hold for one event derived from a variable but fail for another event derived from the same variable. It must be checked event by event.`
      },
      {
        tag: "Real world · confounding in data",
        title: "Ice cream and drownings: dependent overall, independent given temperature",
        problem: "On a given day it is hot with probability $0.5$ and mild otherwise. Ice cream sells heavily on 80% of hot days and on 20% of mild days. A drowning occurs on 10% of hot days and on 2% of mild days. Assume that, given the temperature, ice cream sales and drownings are independent. Are they independent overall? What does a naive analyst conclude, and what is the right analysis?",
        steps: [
          String.raw`Let $T$ be hot/mild, $I$ = heavy ice cream day and $D$ = drowning day. The assumption is $P(I\cap D\mid T)=P(I\mid T)P(D\mid T)$ for each temperature.`,
          "Marginals by total probability: $P(I)=0.5(0.8)+0.5(0.2)=0.5$ and $P(D)=0.5(0.1)+0.5(0.02)=0.06$.",
          String.raw`Joint, conditioning on temperature: $P(I\cap D)=0.5(0.8\times0.1)+0.5(0.2\times0.02)=0.04+0.002=0.042$.`,
          String.raw`If $I$ and $D$ were independent we would have $P(I)P(D)=0.03$. We got $0.042$, so they are positively dependent. Directly: $P(D\mid I)=0.042/0.5=0.084$ against $P(D\mid I^c)=(0.06-0.042)/0.5=0.036$, a 2.3-fold ratio.`,
          "Within each temperature there is no association, by construction. The dependence comes entirely from the common cause $T$, which raises both probabilities. Conditioning on $T$ removes it.",
          String.raw`Quantify the leftover association: $\operatorname{Cov}(I,D)=0.042-0.03=0.012$ and the standard deviations are $\sqrt{0.25}=0.5$ and $\sqrt{0.06\times0.94}\approx0.2375$, so the correlation is about $0.10$. It looks small because drownings are rare, but it is real and would be flagged as significant in a large dataset.`
        ],
        result: String.raw`Overall, drowning is $8.4\%$ on heavy ice cream days against $3.6\%$ on other days, but given the temperature the two are independent. A model that predicts drownings from ice cream sales would look good in training and would be useless for intervention (banning ice cream would not help). The same structure appears in ML as spurious correlations, for example a classifier that learns a background that co-occurs with the label.`
      }
    ],
    takeaway: "Disjoint events of positive probability cannot be independent. Grouping or conditioning can also change whether events are independent.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Independent versus mutually exclusive",
        question: String.raw`Events $A$ and $B$ have $P(A)=0.3$ and $P(B)=0.4$. Compute $P(A\cup B)$ and $P(\text{exactly one of }A,B)$ if (i) they are independent and (ii) they are mutually exclusive. Can two mutually exclusive events with positive probability ever be independent?`,
        hint: "Independent means the joint is the product. Mutually exclusive means the joint is zero. Compare the two joint probabilities.",
        answer: [
          String.raw`(i) Independent: $P(A\cap B)=0.12$, so $P(A\cup B)=0.3+0.4-0.12=0.58$, and exactly one occurs with probability $0.58-0.12=0.46$.`,
          String.raw`(ii) Mutually exclusive: $P(A\cap B)=0$, so $P(A\cup B)=0.7$, and exactly one occurs with probability $0.7$.`,
          String.raw`For two mutually exclusive events with $P(A),P(B)>0$, independence would need $0=P(A\cap B)=P(A)P(B)>0$, a contradiction. So they cannot be independent: if $A$ happened, you know for sure that $B$ did not.`,
          "The common mistake is to treat 'no overlap' as 'unrelated'. Mutual exclusivity is the strongest possible form of dependence for events with positive probability."
        ]
      },
      {
        tag: "Real world · hiring and selection",
        title: "Selection creates correlation between independent traits",
        question: "Candidates have two independent traits: $X$ (strong coding, 1 with probability $1/2$) and $Y$ (strong communication, 1 with probability $1/2$). A company hires anyone with $X=1$ or $Y=1$. Among hired people, compute $P(X=1)$, $P(Y=1)$, $P(X=1,Y=1)$ and the correlation between $X$ and $Y$. What does this say about analyzing only hired employees?",
        hint: "Hiring is a collider: it depends on both traits. Compute the probabilities conditional on the hire event, which has probability 3/4.",
        answer: [
          String.raw`$P(\text{hired})=1-\tfrac14=\tfrac34$. Given hired, $P(X=1)=\dfrac{1/2}{3/4}=\dfrac23$, and by symmetry $P(Y=1)=\dfrac23$.`,
          String.raw`$P(X=1,Y=1\mid\text{hired})=\dfrac{1/4}{3/4}=\dfrac13$, but the product of the marginals is $\dfrac23\cdot\dfrac23=\dfrac49$. The traits are dependent among the hired. Learning that a hire has $X=0$ forces $Y=1$.`,
          String.raw`Covariance: $\tfrac13-\tfrac49=-\tfrac19$. Each trait has variance $\tfrac23\cdot\tfrac13=\tfrac29$, so the correlation is $-\tfrac{1}{9}\big/\tfrac{2}{9}=-0.5$.`,
          "Two traits that are independent in the population show a strong negative correlation in the selected sample. This is Berkson's paradox, or conditioning on a collider. In data work it appears whenever training data are filtered by an outcome that depends on both variables, for example analyzing only approved loans."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Pairwise independent but not mutually independent",
        question: String.raw`Let $X_1,X_2$ be independent fair bits and $X_3=X_1\oplus X_2$ (XOR). Show that the three bits are pairwise independent but not mutually independent. Then find the distribution of $S=X_1+X_2+X_3$, compare with three truly independent fair bits, and say which standard results survive.`,
        hint: "Check each pair, then write down the four equally likely outcomes of (X1,X2,X3). For the sum, list its possible values.",
        answer: [
          "The four equally likely outcomes of $(X_1,X_2,X_3)$ are $(0,0,0),(0,1,1),(1,0,1),(1,1,0)$. Any pair of coordinates takes each of its four values $(0,0),(0,1),(1,0),(1,1)$ exactly once, so every pair is independent with uniform marginals.",
          "Triple: $P(X_1=X_2=X_3=1)=0$, but independence would require $1/8$. So the bits are not mutually independent.",
          String.raw`Sum: $S=0$ with probability $1/4$ and $S=2$ with probability $3/4$. It never equals 1 or 3. For three independent bits, $P(S=0)=1/8$ and $S$ is Binomial$(3,\tfrac12)$.`,
          String.raw`Survivors: $\mathbb E[S]=1.5$ and $\operatorname{Var}(S)=\mathbb E[S^2]-2.25=3-2.25=0.75$, the same as for independent bits, because variance of a sum needs only pairwise uncorrelatedness. Chebyshev-type bounds and the weak law of large numbers survive.`,
          "What fails: anything that needs the whole joint distribution, such as Chernoff bounds, the exact distribution of the sum, or the central limit theorem's rate. Taking the XOR of every nonempty subset of $k$ independent bits gives $2^k-1$ pairwise independent bits from only $k$ random bits, which is the idea behind universal hashing and derandomized algorithms."
        ]
      }
    ]
  },
  "c:probability-by-simulation-monte-carlo": {
    intro: "Monte Carlo estimates a probability by simulating many trials of a model and counting how often the event occurs. An indicator is 1 for a hit and 0 otherwise. The simulation estimates the probability under the model you programmed, not necessarily the real-world probability.",
    formula: String.raw`\hat p=\frac1n\sum_{i=1}^n \mathbf 1\{A_i\},\qquad \widehat{\operatorname{SE}}(\hat p)=\sqrt{\frac{\hat p(1-\hat p)}{n}}\quad\text{for independent trials}`,
    visual: {kind:"flow",steps:["Simulate one trial","Record event as 0 or 1","Repeat independently","Average indicators"],caption:"The same event check is applied to every trial before the proportion is calculated."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "How accurate is a 100,000-run birthday simulation, and how many runs do you need?",
        problem: String.raw`You estimate the probability that at least two of 23 people share a birthday by simulating $n=100{,}000$ classrooms with uniform birthdays over 365 days. An interviewer asks: "What is the exact answer, what standard error should you expect from your estimate, and how many simulations are needed to get the answer within $\pm0.001$ with 95% confidence?"`,
        steps: [
          String.raw`Exact value by the complement: $P(\text{all distinct})=\prod_{i=0}^{22}\left(1-\frac{i}{365}\right)\approx0.4927$, so $p\approx0.5073$.`,
          String.raw`Each simulated classroom is an independent Bernoulli($p$) hit indicator. In code: draw 23 birthdays uniformly from 365 days, record a hit if two coincide, repeat $n$ times, and average. Then $\hat p$ has mean $p$ and standard error $\sqrt{p(1-p)/n}=\sqrt{0.5073\times0.4927/100{,}000}\approx0.00158$.`,
          String.raw`A 95% normal-approximation interval is $\hat p\pm1.96\times0.00158=\hat p\pm0.0031$. So a typical run lands between about $0.504$ and $0.510$, and the third decimal is not reliable.`,
          String.raw`For a half-width of $0.001$: $1.96\sqrt{p(1-p)/n}\le0.001\Rightarrow n\ge\dfrac{1.96^2\,p(1-p)}{0.001^2}$. The worst case is $p(1-p)=1/4$ at $p=1/2$, giving $n\ge960{,}400$. For this $p$ almost the same number is needed.`,
          String.raw`The error shrinks like $1/\sqrt n$, so ten times the precision costs 100 times the runs. Quadrupling the runs only halves the error.`
        ],
        result: String.raw`The exact answer is about $0.5073$, a 100,000-run estimate has standard error about $0.0016$ (95% half-width $0.003$), and about 960,000 runs are needed for $\pm0.001$. Before trusting any simulated probability, report the standard error. When an exact formula exists, use the simulation to check it rather than the other way round.`
      },
      {
        tag: "Real world · credit risk",
        title: "Simulating a rare portfolio loss event",
        problem: "A bank holds 100 independent loans, each defaulting with probability $0.02$. A risk limit is breached if 8 or more loans default. The team plans to estimate that probability by simulation with 100,000 trials, and later to examine the tail of 10 or more defaults. How reliable are those estimates, and what changes for the rarer event?",
        steps: [
          String.raw`The number of defaults is Binomial$(100,0.02)$. The exact tail is $P(X\ge8)\approx9.32\times10^{-4}$ and $P(X\ge10)\approx3.44\times10^{-5}$. We use the exact values to judge the simulation, because for correlated defaults no such formula would exist.`,
          String.raw`For $p=9.32\times10^{-4}$ and $n=10^5$, the standard error is $\sqrt{p(1-p)/n}\approx9.7\times10^{-5}$. Five repeated runs gave $0.00088,0.00082,0.00091,0.00081,0.00111$, all within about $2\times10^{-4}$ of the truth, consistent with a standard error of $10^{-4}$.`,
          String.raw`What matters for rare events is the relative error $\sqrt{(1-p)/(np)}$. At $p=9.32\times10^{-4}$ we expect about 93 hits and the relative error is about 10%. That is acceptable for a rough capital number.`,
          String.raw`At $p=3.44\times10^{-5}$ we expect only $3.4$ hits in $10^5$ trials, giving a relative error of about 54%. A run could easily show 0 or 8 hits. The Wald interval $\hat p\pm1.96\,\widehat{SE}$ is meaningless with so few hits.`,
          String.raw`To reach 10% relative error for the second event we need $n=(1-p)/(0.1^2\,p)\approx100/p\approx2.9\times10^{6}$ trials, about 30 times more than for the first event.`
        ],
        result: "The 8-default limit is estimated to about 10% relative accuracy with 100,000 trials, but the 10-default tail needs about three million trials for the same accuracy. For rare events the cost scales like $1/p$, which is why practitioners use importance sampling (shifting the default probabilities, then reweighting), stratification or analytic approximations in the tail."
      }
    ],
    takeaway: "More trials reduce random simulation error, not modeling errors. For rare events, zero hits do not prove probability zero.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Estimating pi with random points: the cost of three decimals",
        question: String.raw`You estimate $\pi$ by drawing $n$ points uniformly in the unit square and computing $\hat\pi=4\times(\text{fraction inside the quarter circle})$. What is the standard error of $\hat\pi$ for $n=10^6$? How many points are needed so that $\hat\pi$ is within $\pm0.0005$ of $\pi$ with 95% confidence?`,
        hint: "The hit probability is pi/4. The estimator is 4 times a binomial proportion, so its variance is 16 p(1-p)/n.",
        answer: [
          String.raw`A point lands inside with probability $p=\pi/4\approx0.7854$, so $\hat\pi=4\hat p$ with $\operatorname{Var}(\hat\pi)=16\,p(1-p)/n$.`,
          String.raw`$p(1-p)=0.7854\times0.2146\approx0.1686$, so the standard deviation of $4\hat p$ is $4\sqrt{0.1686/10^6}\approx0.00164$ for $n=10^6$.`,
          String.raw`For a 95% half-width of $0.0005$ we need $1.96\times4\sqrt{0.1686/n}\le0.0005$, that is $n\ge\left(\dfrac{1.96\times4\times0.4106}{0.0005}\right)^2\approx4.14\times10^7$.`,
          "Forty million points for three correct digits shows how slow plain Monte Carlo converges (error proportional to 1/sqrt(n)). Quasi-random sequences or deterministic series converge far faster for low-dimensional problems. Monte Carlo is chosen for high dimensions, where its rate does not depend on the dimension."
        ]
      },
      {
        tag: "Real world · A/B test planning",
        title: "Estimate the power of an A/B test by simulation",
        question: String.raw`A baseline page converts at 10% and a redesign truly converts at 11%. You plan 15,000 visitors per arm and a two-sided test with $\alpha=0.05$ using a pooled two-proportion z statistic. Describe a simulation to estimate the power, give the expected answer, and say how precise a 20,000-replication estimate is.`,
        hint: "Draw two binomial counts, compute the z statistic and record whether it rejects. Power is the rejection rate under the true effect. Compare with the normal approximation.",
        answer: [
          String.raw`Each replication: draw $a\sim\text{Bin}(15000,0.10)$ and $b\sim\text{Bin}(15000,0.11)$, form $\hat p_A=a/n$, $\hat p_B=b/n$, pool $\bar p=(\hat p_A+\hat p_B)/2$, compute $z=(\hat p_B-\hat p_A)/\sqrt{2\bar p(1-\bar p)/n}$, and record whether $|z|>1.96$.`,
          String.raw`The analytic normal approximation gives power $\approx0.8065$. A 20,000-replication run gave $0.807$, in agreement. At $n=10{,}000$ per arm the analytic value is $0.636$ and the simulation gave $0.634$.`,
          String.raw`The power estimate is itself a Monte Carlo proportion, with standard error $\sqrt{0.8\times0.2/20{,}000}\approx0.0028$, so about $\pm0.006$ at 95%. It is accurate enough to choose a sample size.`,
          "Why simulate when a formula exists? A simulation extends to cases without formulas: sequential peeking, clustered users, ratio metrics or CUPED adjustment. Fix the random seed for reproducibility, and remember that the simulation only answers the question for the assumed effect size, here a 1-point lift."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Zero hits in 10,000 simulations: what do you report?",
        question: String.raw`A barrier-option risk simulation with 10,000 independent paths shows no breach of the barrier. A colleague reports "probability of breach is 0 $\pm$ 0". Give a defensible 95% upper bound on the true breach probability, explain what is wrong with the colleague's interval, and name two other ways the reported accuracy could be too optimistic.`,
        hint: "If the true probability were p, the chance of seeing zero hits in n trials is (1-p)^n. Find the p at which this equals 5%.",
        answer: [
          String.raw`With true breach probability $p$, the chance of seeing no breach in $n=10{,}000$ independent paths is $(1-p)^n$. Setting this to $0.05$ gives $p=1-0.05^{1/n}\approx2.995\times10^{-4}$.`,
          String.raw`This is the 'rule of three': the 95% upper bound is about $3/n=3\times10^{-4}$. Any $p$ larger than that would have produced at least one breach with at least 95% probability.`,
          String.raw`The colleague's interval uses $\sqrt{\hat p(1-\hat p)/n}$, which is exactly 0 when $\hat p=0$. The normal-approximation standard error is meaningless at the boundary. Use an exact (Clopper-Pearson) or Wilson interval, or the rule of three.`,
          "Other sources of optimism: paths are not independent (reused random seeds, antithetic pairs counted as independent, or a poor random number generator), and the model itself may be wrong, so the simulated probability is only the probability under the model, not the real-world frequency. The number to report is 'under this model, at most about 0.03% with 95% confidence', followed by importance sampling if the tail matters."
        ]
      }
    ]
  },
  "c:naive-bayes-as-an-application": {
    intro: "Naive Bayes scores each class using its prior times the likelihood of the observed features. The naive assumption is that features are independent once the class is fixed. This lets the classifier multiply simple feature likelihoods instead of estimating a large joint table.",
    formula: String.raw`\hat c=\arg\max_c\left[\log P(c)+\sum_j\log P(X_j=x_j\mid c)\right]`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Classify a message with multinomial naive Bayes and Laplace smoothing",
        problem: "A spam filter is trained on 4 spam and 6 legitimate emails with a four-word vocabulary. In spam the word counts are free 5, win 4, meeting 1, report 2 (12 tokens). In legitimate email they are free 1, win 0, meeting 6, report 5 (12 tokens). Classify the message \"free win meeting\" (each word once). Show what goes wrong without smoothing and compute the posterior with add-one smoothing.",
        steps: [
          String.raw`Priors from document counts: $P(\text{spam})=0.4$ and $P(\text{ham})=0.6$. The naive assumption turns the likelihood into a product over tokens: $P(\text{msg}\mid c)=\prod_jP(w_j\mid c)$.`,
          String.raw`Unsmoothed estimates give $P(\text{win}\mid\text{ham})=0/12=0$. The ham score for any message containing "win" is then exactly 0, regardless of the strong ham word "meeting". A single unseen word can veto a class.`,
          "Add-one (Laplace) smoothing adds 1 to every count and the vocabulary size $V=4$ to every total, so each denominator is $12+4=16$. Spam: $(6,5,2,3)/16$. Ham: $(2,1,7,6)/16$ for (free, win, meeting, report).",
          String.raw`Scores for the message: spam $=0.4\times\frac{6}{16}\cdot\frac{5}{16}\cdot\frac{2}{16}=0.4\times\frac{60}{4096}\approx0.005859$. Ham $=0.6\times\frac{2}{16}\cdot\frac1{16}\cdot\frac7{16}=0.6\times\frac{14}{4096}\approx0.002051$.`,
          String.raw`Normalize: $P(\text{spam}\mid\text{msg})=\dfrac{0.005859}{0.005859+0.002051}\approx0.741$. In log space the scores are $-5.140$ and $-6.190$, a gap of $1.050$, and the sigmoid of $1.050$ is $0.741$.`
        ],
        result: String.raw`The message is classified as spam with posterior about 74%. Smoothing replaced an infinite penalty (zero probability) with a finite one, and the final decision weighs "free" and "win" (spam evidence) against "meeting" (ham evidence). Work with log scores in practice and compare them with a single subtraction, since the denominator $P(\text{msg})$ is common to both classes.`
      },
      {
        tag: "Real world · text classification",
        title: "Why naive Bayes probabilities are overconfident on repeated evidence",
        problem: "A phrase occurs 3 times as often in spam as in legitimate mail (likelihood ratio 3), with a 50-50 prior. A tokenizer splits the phrase into 5 features that always appear together, so a naive Bayes model treats them as 5 independent pieces of evidence. What probability does the model output compared with the correct one, and what does this mean for using its probabilities in a product?",
        steps: [
          String.raw`Correct posterior: prior odds $1$ times the single likelihood ratio $3$ gives odds $3$, so $P(\text{spam})=3/4=0.75$.`,
          String.raw`Naive Bayes multiplies one ratio per feature. With 5 copies the odds are $3^5=243$, so $P(\text{spam})=243/244\approx0.9959$.`,
          String.raw`In log-odds the model adds $\ln3\approx1.099$ five times, a total of $5.49$, instead of $1.099$. The evidence has been counted five times.`,
          "With 10 copies the odds are $3^{10}=59{,}049$ and the probability is $0.99998$. Confidence grows without bound as correlated features are added, even though no new information arrived.",
          "The ranking of messages by score can still be good, because the distortion is monotone for similar messages. But the probabilities are not calibrated, so any decision that uses a threshold on the probability, such as auto-deleting above 0.99, behaves badly."
        ],
        result: "The model says 99.6% where the truth is 75%. Naive Bayes is a strong baseline for ranking and classification when features are numerous, but its output must be recalibrated (Platt scaling or isotonic regression on held-out data) before it is used as a probability. If correlated features matter, use logistic regression or a model that learns feature weights jointly."
      }
    ],
    takeaway: "Logs turn products into sums and help avoid underflow. Smoothing prevents an unseen feature from giving a whole class an automatic zero score.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Why the naive assumption is a statistical bargain",
        question: String.raw`A classifier has $K=2$ classes and $d=30$ binary features. How many free parameters does a full joint model $P(x\mid c)$ need, and how many does naive Bayes need? Why does this difference matter for a training set of one million examples?`,
        hint: "A full table over 30 bits has 2^30 cells with one sum-to-one constraint per class. Naive Bayes needs one Bernoulli parameter per feature per class.",
        answer: [
          "Full joint: each class needs a table over $2^{30}=1{,}073{,}741{,}824$ cells with one constraint, so $2^{30}-1$ free parameters per class. Over 2 classes plus one class prior, that is $2(2^{30}-1)+1=2{,}147{,}483{,}647$.",
          String.raw`Naive Bayes: $30$ Bernoulli parameters per class, so $2\times30=60$, plus one class prior. In total $61$ parameters.`,
          "With $10^6$ examples the full model has about 2,000 parameters per observation, so almost every cell is empty and the estimates are useless without regularization. Naive Bayes has about 16,000 examples per parameter, so each is estimated precisely.",
          "The price is bias: the independence assumption is almost never true. The bargain is that low variance with moderate bias often beats high variance with no bias, particularly with small data. It also trains in one pass of counting, with no optimization."
        ]
      },
      {
        tag: "Real world · long documents",
        title: "Underflow and the log-sum-exp trick",
        question: "A document has 5000 tokens, and each token has probability about $10^{-4}$ under each class. Explain why multiplying the probabilities fails in double precision, and compute the posterior if the two class log-scores are $-46{,}052.0$ and $-46{,}055.2$ (these include the priors).",
        hint: "Work with the sum of logs. To convert to probabilities, subtract the maximum log-score first, so the largest term is exp(0)=1.",
        answer: [
          String.raw`The product is $(10^{-4})^{5000}=10^{-20{,}000}$. Doubles bottom out near $10^{-308}$ (and $5\times10^{-324}$ with denormals), so the product becomes exactly 0 for both classes, and the posterior is $0/0$.`,
          String.raw`In log space the score is $5000\ln(10^{-4})=-46{,}051.7$, which is an ordinary number. Add the log prior and compare classes by subtracting.`,
          String.raw`Posterior of the first class: subtract the maximum, so the weights are $e^{0}=1$ and $e^{-3.2}\approx0.0408$. The posterior is $1/(1+0.0408)\approx0.9608$.`,
          "Never exponentiate the raw log scores. The log-sum-exp trick, log sum_i exp(s_i) = m + log sum_i exp(s_i - m) with m = max s_i, is also what softmax implementations use. The tiny absolute probability of the document is irrelevant for classification, only the differences between the class scores matter."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Bernoulli naive Bayes is a linear classifier",
        question: String.raw`With binary features $x_j\in\{0,1\}$ and $\theta_{jc}=P(x_j=1\mid c)$, show that the log-odds of class 1 versus class 0 under naive Bayes are linear in $x$, and give the weights. Evaluate a weight for $\theta_{j1}=0.8$, $\theta_{j0}=0.2$. Why can logistic regression fit the same decision rule better, and what breaks when two features are duplicates?`,
        hint: "Write the log-likelihood of one binary feature as x log(theta) + (1-x) log(1-theta), subtract the two classes, and collect terms in x_j.",
        answer: [
          String.raw`Log-odds $=\ln\frac{\pi_1}{\pi_0}+\sum_j\left[x_j\ln\frac{\theta_{j1}}{\theta_{j0}}+(1-x_j)\ln\frac{1-\theta_{j1}}{1-\theta_{j0}}\right]$. Collecting terms in $x_j$ gives $b+\sum_jw_jx_j$.`,
          String.raw`The weights are $w_j=\ln\dfrac{\theta_{j1}(1-\theta_{j0})}{\theta_{j0}(1-\theta_{j1})}$ and the bias is $b=\ln\frac{\pi_1}{\pi_0}+\sum_j\ln\frac{1-\theta_{j1}}{1-\theta_{j0}}$. Each weight is the log odds ratio of the feature.`,
          String.raw`For $\theta_{j1}=0.8$ and $\theta_{j0}=0.2$, $w_j=\ln\dfrac{0.8\times0.8}{0.2\times0.2}=\ln16\approx2.773$.`,
          "This is the same functional form as logistic regression. Naive Bayes is generative: it sets each weight separately from counts, so it is fast and good with little data. Logistic regression is discriminative: it fits all weights together by maximizing the conditional likelihood, so it can down-weight redundant features.",
          "If a feature is duplicated, naive Bayes counts its weight twice, shifting the decision boundary and inflating confidence, as in the repeated-phrase example. Logistic regression splits the weight between the copies, so the prediction is unchanged. That is why logistic regression usually wins with plenty of data while naive Bayes can win with very little."
        ]
      }
    ]
  },
  "c:discrete-random-variables-and-pmfs": {
    intro: "A random variable assigns a number to each outcome. A discrete random variable has a finite or countable set of values, called its support. A probability mass function (PMF) gives the probability of each value; to get a range probability, add the masses in that range.",
    formula: String.raw`p_X(x)=P(X=x),\qquad \sum_x p_X(x)=1,\qquad P(X\in S)=\sum_{x\in S}p_X(x)`,
    visual: {kind:"plot",x:"Number of heads",y:"Probability mass",series:[{label:"Two fair tosses",points:[[0,0.25],[1,0.5],[2,0.25]]}],caption:"Only the integer coordinates carry probability; the middle value has twice the mass of each endpoint."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "The PMF of the maximum of two dice, and what to pay to play",
        problem: String.raw`A game pays you the larger of two fair dice, in dollars. An interviewer asks: "Write the PMF of the payoff $M=\max(D_1,D_2)$ and prove it sums to 1. What is the fair price of the game? If the house charges 4 dollars, what is your expected profit per play?"`,
        steps: [
          String.raw`Use the CDF, which is easier: $M\le m$ exactly when both dice are at most $m$, so $P(M\le m)=(m/6)^2=m^2/36$ for $m=1,\dots,6$.`,
          String.raw`Difference the CDF to get the PMF: $P(M=m)=\dfrac{m^2-(m-1)^2}{36}=\dfrac{2m-1}{36}$. The values are $\tfrac1{36},\tfrac3{36},\tfrac5{36},\tfrac7{36},\tfrac9{36},\tfrac{11}{36}$.`,
          "Check the PMF: $1+3+5+7+9+11=36$, so the masses sum to 1. The count also has a direct reading: the outcomes with maximum $m$ are those with one die equal to $m$ and the other below it (two ways each, $2(m-1)$) plus the single pair $(m,m)$, giving $2m-1$.",
          String.raw`Expected payoff: $$\mathbb E[M]=\sum_{m=1}^6m\cdot\frac{2m-1}{36}=\frac{1+6+15+28+45+66}{36}=\frac{161}{36}\approx4.472.$$`,
          "Profit at a 4-dollar price: $4.472-4=0.472$ dollars per play. Over 1000 plays the expected profit is about 472 dollars.",
          "Sanity check: one die has mean $3.5$, and the maximum of two must be larger. The value $4.47$ also lies below the top face 6, as it must."
        ],
        result: String.raw`$P(M=m)=(2m-1)/36$, the fair price is $161/36\approx4.47$ dollars, and a 4-dollar entry fee gives an expected profit of about 0.47 dollars per play. Computing the CDF first and differencing is the standard way to get a PMF for a maximum or minimum.`
      },
      {
        tag: "Real world · inventory planning",
        title: "Choose a stock level from a demand PMF (newsvendor)",
        problem: "A bakery sells a perishable item. Daily demand $D$ has PMF $0.05,0.15,0.25,0.25,0.20,0.10$ for demand $0,1,2,3,4,5$. Each unit costs 4 dollars to make and sells for 10 dollars; unsold units are worthless. How many units should the bakery bake, what is the probability of selling out, and what fraction of demand is served at that level?",
        steps: [
          String.raw`Check the PMF: $0.05+0.15+0.25+0.25+0.20+0.10=1.00$. Mean demand is $\mathbb E[D]=0.15+0.5+0.75+0.8+0.5=2.7$.`,
          String.raw`With $s$ units baked, units sold are $\min(D,s)$. For $s=3$: $\mathbb E[\min(D,3)]=1(0.15)+2(0.25)+3(0.25+0.20+0.10)=0.15+0.50+1.65=2.30$.`,
          String.raw`Expected profit is $10\,\mathbb E[\min(D,s)]-4s$. For $s=1,\dots,5$ this is $5.5,\ 9.5,\ 11.0,\ 10.0,\ 7.0$, so $s=3$ is best.`,
          String.raw`Cross-check with the critical-ratio rule: bake the smallest $s$ with $P(D\le s)\ge\dfrac{10-4}{10}=0.6$. The CDF is $0.05,0.20,0.45,0.70,0.90,1.00$, so $s=3$ is the first value that reaches $0.6$.`,
          String.raw`Marginal view: the $s$-th unit sells only if $D\ge s$, which has probability $P(D\ge s)$. The third unit sells with probability $0.55$ and earns $10(0.55)=5.5$ in expectation against a cost of 4, so it is worth baking. The fourth unit sells with probability $0.30$ and earns only $3.0$, below its cost of 4, so stop at 3 units.`,
          String.raw`Stockout probability at $s=3$: $P(D>3)=0.20+0.10=0.30$. Fill rate: $2.30/2.7\approx0.852$, so 85% of customer demand is served.`
        ],
        result: "Bake 3 units. Expected profit is 11 dollars per day, the bakery sells out 30% of days, and it serves about 85% of demand. The optimal stock is a quantile of the demand distribution (the ratio of underage cost to total cost), not the mean demand of 2.7, which is why a full PMF is needed instead of an average."
      }
    ],
    takeaway: "The distinct numeric values need not be equally likely even when the underlying outcomes are.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "A loaded die with probability proportional to the face",
        question: String.raw`A die is loaded so that $P(X=k)=ck$ for $k=1,\dots,6$. Find $c$, then compute $P(X\text{ even})$, $P(X\ge5)$ and $\mathbb E[X]$. How does the mean compare with a fair die?`,
        hint: "The probabilities must sum to 1, which fixes c. Then sum the relevant masses.",
        answer: [
          String.raw`$\sum_{k=1}^6ck=21c=1$, so $c=1/21$. The PMF is $1/21,2/21,\dots,6/21$.`,
          String.raw`Even faces: $(2+4+6)/21=12/21=4/7\approx0.571$. Faces 5 or 6: $(5+6)/21=11/21\approx0.524$.`,
          String.raw`Mean: $\mathbb E[X]=\sum_kk\cdot\tfrac{k}{21}=\tfrac{1+4+9+16+25+36}{21}=\tfrac{91}{21}=\tfrac{13}{3}\approx4.333$, compared with $3.5$ for a fair die.`,
          String.raw`Spread: $\mathbb E[X^2]=\sum_kk^3/21=441/21=21$, so $\operatorname{Var}(X)=21-(13/3)^2=20/9\approx2.22$, narrower than the fair-die value $35/12\approx2.92$ because mass piles up on the high faces.`,
          "A fair die gives P(even) = 0.5, so this loading is detectable. Always verify that a candidate PMF is nonnegative and sums to 1 before using it, since a mis-normalized PMF is a common source of wrong expectations."
        ]
      },
      {
        tag: "Real world · LLM inference",
        title: "Sampling from a next-token PMF: temperature and top-p",
        question: "A language model's next-token PMF over five candidates is $(0.50,0.20,0.15,0.10,0.05)$. (a) Apply top-$p$ sampling with $p=0.8$ and give the renormalized PMF. (b) Apply temperature $T=0.5$ (raise probabilities to the power $1/T$ and renormalize). (c) Apply the temperature first, then top-$p$ with $p=0.8$. Does the order matter?",
        hint: "Top-p keeps the smallest set of most likely tokens whose cumulative mass reaches p, then renormalizes. Temperature 0.5 squares the probabilities before normalizing.",
        answer: [
          "(a) Cumulative masses are $0.50,0.70,0.85$, so the first three tokens are needed to reach $0.8$. Renormalize by $0.85$: $(0.588,0.235,0.176)$ for the three kept tokens, and 0 for the others.",
          "(b) Squares are $0.25,0.04,0.0225,0.01,0.0025$ with sum $0.325$. The tempered PMF is $(0.769,0.123,0.069,0.031,0.008)$. Lower temperature sharpens the distribution toward the most likely token.",
          "(c) After tempering, cumulative masses are $0.769,0.892$, so only two tokens are needed. The renormalized PMF is $(0.862,0.138)$ on the top two tokens.",
          "The order matters: top-p after tempering keeps 2 tokens, while temperature applied after truncating keeps 3 and then sharpens them. Libraries differ in this order, so the same settings can give different sampling behavior. Both steps preserve the property that the final masses are nonnegative and sum to 1."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "A PMF with infinite mean: the St. Petersburg game",
        question: "A fair coin is flipped until the first head, which occurs on flip $k$ with probability $2^{-k}$, and the payoff is $2^k$ dollars. Show the PMF is valid, show the expected payoff is infinite, and find the expected payoff when the casino can pay at most $2^{20}$ dollars (about a million). What price would a log-utility player pay?",
        hint: "Each term of the expectation sum is 2^k times 2^(-k). For the cap, split the sum at k = 20. For log utility compute the expected value of the base-2 logarithm of the payoff.",
        answer: [
          String.raw`Validity: $\sum_{k\ge1}2^{-k}=1$. Expectation: $\sum_{k\ge1}2^k\cdot2^{-k}=\sum_{k\ge1}1=\infty$. Every flip count contributes exactly 1 to the sum, and there are infinitely many.`,
          String.raw`Capped at $2^{20}$: flips $k\le20$ contribute $1$ each, giving 20, and the event $k>20$ (probability $2^{-20}$) pays the cap, contributing $2^{20}\cdot2^{-20}=1$. The total is $21$ dollars. A bankroll of a million dollars lowers the value from infinity to just 21.`,
          String.raw`Log utility: $\mathbb E[\log_2\text{payoff}]=\sum_kk\,2^{-k}=2$, so the certainty equivalent is $2^2=4$ dollars. A risk-averse player pays about 4 dollars. Bernoulli's resolution of the paradox was exactly to use a concave utility.`,
          "What breaks: the mean exists only if the sum converges. With an infinite mean, the sample average of n plays does not settle down; it keeps growing roughly like log2(n), so the law of large numbers in its usual form fails. Any pricing based on the average payoff is unstable."
        ]
      }
    ]
  },
  "c:continuous-random-variables-pdfs-and-cdfs": {
    intro: "For a continuous model with a probability density function (PDF), probability comes from area under the density, not from its height at a point. The cumulative distribution function (CDF) records the probability of being at or below a threshold and applies to discrete variables too.",
    formula: String.raw`F_X(x)=P(X\le x),\qquad P(a<X\le b)=F_X(b)-F_X(a)=\int_a^b f_X(t)\,dt`,
    visual: {kind:"plot",x:"Delay (seconds)",y:"Cumulative probability",series:[{label:"Uniform delay from 0 to 4",points:[[-1,0],[0,0],[1,0.25],[2,0.5],[3,0.75],[4,1],[5,1]]}],caption:"The CDF is flat outside the possible delays; an interval probability is the vertical rise between its endpoints."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Break a stick: a density above 1 and an infinite expected ratio",
        problem: "A stick of length 1 is broken at a point $U$ chosen uniformly. An interviewer asks: \"What is the probability that the longer piece is at least twice as long as the shorter piece? Find the density of the shorter piece and notice that it exceeds 1. What is the median of the ratio longer/shorter, and is its expectation finite?\"",
        steps: [
          String.raw`Let $M=\min(U,1-U)$ be the shorter piece, with values in $[0,\tfrac12]$. Use the CDF: for $0\le m\le\tfrac12$, $M\le m$ exactly when $U\le m$ or $U\ge1-m$, so $F_M(m)=m+m=2m$.`,
          String.raw`Differentiate: $f_M(m)=2$ on $[0,\tfrac12]$, the uniform density on that half-interval. The density is 2, above 1, which is allowed because the interval has length $\tfrac12$ and the total area is $2\times\tfrac12=1$. A density is not a probability.`,
          String.raw`The longer piece is at least twice the shorter exactly when $M\le\tfrac13$, because then $1-M\ge2M$. So $P=F_M(1/3)=2/3$.`,
          String.raw`Median of the ratio $R=(1-M)/M$: $R$ is decreasing in $M$, and the median of $M$ is $\tfrac14$, so the median ratio is $(1-\tfrac14)/\tfrac14=3$.`,
          String.raw`Expectation: $\mathbb E[R]=\int_0^{1/2}\frac{1-m}{m}\cdot2\,dm=2\int_0^{1/2}\left(\frac1m-1\right)dm$, which diverges because $\int_0^{1/2}dm/m=\infty$. Tiny shorter pieces make a huge ratio often enough that the average does not exist.`
        ],
        result: String.raw`The probability is $2/3$, the shorter piece has density 2 on $[0,\tfrac12]$, the median ratio is 3, and the mean ratio is infinite. The CDF route turns a geometric question into a one-line calculation, and the divergent mean shows why medians and quantiles are preferred for ratio-type quantities.`
      },
      {
        tag: "Real world · auction design",
        title: "Expected winning bid and seller revenue with nine bidders",
        problem: "Nine bidders have independent private values uniformly distributed on $[0,100]$ (in thousands of dollars). A seller runs a sealed-bid second-price auction where bidders bid their true value, so the price is the second-highest value. What is the expected highest value, and what revenue should the seller expect?",
        steps: [
          "Let $V_{(9)}$ be the highest value. It is at most $v$ exactly when all nine values are at most $v$, so $F(v)=(v/100)^9$ on $[0,100]$.",
          String.raw`Differentiate: $f(v)=9v^8/100^9$. Then $\mathbb E[V_{(9)}]=\int_0^{100}v\cdot\dfrac{9v^8}{100^9}\,dv=\dfrac{9}{100^9}\cdot\dfrac{100^{10}}{10}=90$.`,
          "For $n$ bidders in general, the $k$-th smallest of $n$ independent uniform $[0,1]$ values has mean $k/(n+1)$. The highest is $k=n$ with mean $n/(n+1)=0.9$, so $90$ on the 100 scale, matching.",
          "The second-highest is $k=n-1=8$, so its mean is $8/10$ of 100, which is $80$. In a truthful second-price auction the seller collects the second-highest value.",
          String.raw`Revenue equivalence check: in a first-price auction, bidders shade to $\tfrac{n-1}{n}v=\tfrac89v$, so the seller collects $\tfrac89\cdot90=80$, the same expected revenue as the second-price rule. Different formats can differ in risk but not in average revenue here.`,
          "A simulation of 200,000 auctions gave means $90.03$ and $80.05$, in line with the exact values."
        ],
        result: String.raw`The winner's value averages 90 and the seller's revenue averages 80 (thousand dollars). The 10-point gap is the winner's surplus. The same order-statistics machinery gives the expected price in many mechanisms, and adding a tenth bidder raises the expected revenue to $100\times9/11\approx81.8$.`
      }
    ],
    takeaway: "A density can exceed one: it is probability per unit of the measurement scale. Its total area, not its peak height, must equal one.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "A density with a peak of 1.5",
        question: "A random variable on $[0,1]$ has density $f(x)=6x(1-x)$. Verify that it is a valid density, compute its CDF, find $P(X>0.75)$, and explain why $f(0.5)=1.5$ is not a probability above 1.",
        hint: "Integrate f over [0,1] for validity. The CDF is the integral of f from 0 to x. Probability is area, and the interval has width 1.",
        answer: [
          String.raw`Validity: $f\ge0$ on $[0,1]$ and $\int_0^16x(1-x)\,dx=6\left(\tfrac12-\tfrac13\right)=1$.`,
          String.raw`CDF: $F(x)=\int_0^x6t(1-t)\,dt=3x^2-2x^3$ for $0\le x\le1$.`,
          String.raw`$P(X>0.75)=1-F(0.75)=1-(3\times0.5625-2\times0.421875)=1-(1.6875-0.84375)=0.15625$.`,
          String.raw`Moments: by symmetry the mean is $\tfrac12$, and $\mathbb E[X^2]=\int_0^16x^3(1-x)\,dx=6\left(\tfrac14-\tfrac15\right)=0.3$, so $\operatorname{Var}(X)=0.3-0.25=0.05$ and the standard deviation is about $0.224$.`,
          "The density value 1.5 at x = 0.5 is the probability per unit length near that point. The probability that X lies within 0.01 of 0.5 is about 1.5 x 0.02 = 0.03, which is well below 1. Only the area under the curve over the whole range must equal 1."
        ]
      },
      {
        tag: "Real world · latency SLOs",
        title: "Tail latency with an exponential model, and fan-out",
        question: "A service's response time is modeled as exponential with mean 200 ms. What fraction of requests exceed 500 ms, and what is the 99th-percentile latency? If a page calls 10 independent copies of this service in parallel and waits for all of them, what fraction of page loads finish within 500 ms?",
        hint: "The exponential CDF is 1 - exp(-t/mean). Invert it for a percentile. For parallel calls, all must finish, so the individual probabilities multiply.",
        answer: [
          String.raw`$P(T>500)=e^{-500/200}=e^{-2.5}\approx0.0821$, so about 8.2% of calls exceed 500 ms.`,
          String.raw`The $p$-quantile solves $1-e^{-t/200}=p$, so $t=-200\ln(1-p)$. For $p=0.99$, $t=200\ln100\approx921$ ms. The 99.9th percentile is $200\ln1000\approx1382$ ms.`,
          String.raw`Fan-out: each call finishes within 500 ms with probability $0.9179$, and independence gives $0.9179^{10}\approx0.4246$. Only about 42% of page loads finish within 500 ms even though 92% of individual calls do.`,
          "The takeaway is that the tail of the maximum dominates user experience. A 99th-percentile target on a backend becomes the median experience for a page with 69 parallel calls, since 0.99^69 is about 0.5. Hence the effort that large systems spend on tail latency (hedged requests, replicas)."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Sample a uniform point in a disk: why radius equals U is wrong",
        question: String.raw`You can generate independent uniform $[0,1]$ numbers. Describe how to sample a point uniformly from the unit disk. A colleague proposes $r=U_1$ and $\theta=2\pi U_2$. Find the true CDF of the radius for a uniform point in the disk, show the proposal fails, and give the correct transformation.`,
        hint: "Uniform in the disk means probability is proportional to area. Compute P(R <= r) as a ratio of areas and invert the CDF.",
        answer: [
          String.raw`For a uniform point, $P(R\le r)=\dfrac{\pi r^2}{\pi}=r^2$ for $0\le r\le1$. The density of the radius is $2r$, so large radii are more likely, because the annulus at radius $r$ has area proportional to $r$.`,
          String.raw`With $r=U_1$, $P(R\le r)=r$ instead of $r^2$. For example $P(R\le0.5)=0.5$ rather than $0.25$: the points cluster near the center, the mean radius is $0.5$ rather than $2/3$, and the density per unit area is proportional to $1/r$.`,
          String.raw`Inverse-CDF fix: set $F(R)=R^2=U_1$, so $R=\sqrt{U_1}$, and take $\theta=2\pi U_2$. A simulation of 400,000 points confirmed a mean radius of $0.667$ for $\sqrt U$ against $0.500$ for the naive method.`,
          String.raw`General principle (probability integral transform): if $X$ is continuous with CDF $F$, then $F(X)\sim\text{Unif}[0,1]$, so $F^{-1}(U)$ has the distribution $F$. This fails for discrete $X$, which has jumps, so $F(X)$ is not uniform there.`
        ]
      }
    ]
  },
  "c:expectation-and-its-linearity": {
    intro: "Expectation is the probability-weighted average of a random variable, when the average exists. For a discrete variable sum value times mass; for a variable with a density integrate value times density. Linearity lets you add expectations even when the variables are dependent.",
    formula: String.raw`\mathbb E[X]=\sum_x x p_X(x)\ \text{or}\ \int x f_X(x)\,dx,\qquad \mathbb E[aX+bY+c]=a\mathbb E[X]+b\mathbb E[Y]+c`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Expected same-color neighbors in a shuffled deck",
        problem: "A standard 52-card deck, 26 red and 26 black, is shuffled and laid out in a row. An interviewer asks: \"What is the expected number of adjacent pairs of cards with the same color? Do not try to find the whole distribution. Then tell me the expected number of fixed points of a random permutation of $n$ items, and why it does not depend on $n$.\"",
        steps: [
          String.raw`Let $I_i$ be the indicator that cards $i$ and $i+1$ have the same color, for $i=1,\dots,51$. The count is $X=\sum_{i=1}^{51}I_i$.`,
          String.raw`Linearity of expectation holds without any independence assumption, so $\mathbb E[X]=\sum_i\mathbb E[I_i]=\sum_iP(\text{pair }i\text{ matches})$.`,
          "Fix a position $i$. Whatever color card $i$ has, 25 of the remaining 51 cards share that color, and card $i+1$ is equally likely to be any of them. So $P(I_i=1)=25/51$.",
          String.raw`Therefore $\mathbb E[X]=51\times\tfrac{25}{51}=25$. A simulation of 20,000 shuffles gave a mean of $24.99$.`,
          String.raw`Fixed points. Let $J_i$ indicate that item $i$ lands in position $i$. Then $P(J_i=1)=1/n$ by symmetry, so $\mathbb E\left[\sum J_i\right]=n\cdot\tfrac1n=1$ for every $n$.`,
          "The $J_i$ are dependent (if all but one are fixed, the last is fixed too), but dependence is irrelevant for the mean. It would matter for the variance, which for fixed points is also 1."
        ],
        result: "The expected number of same-color neighbors is 25, and a random permutation has one fixed point on average for any $n$. The method is to write the count as a sum of indicators, compute each indicator's probability by symmetry, and add. Do not try to enumerate the distribution."
      },
      {
        tag: "Real world · quality assurance",
        title: "Coupon collector: how many samples to see every failure class?",
        problem: "A test generator draws failure scenarios uniformly at random from 50 equally likely classes. A tester wants to see every class at least once. On average, how many draws are needed? After only 100 draws, how many distinct classes should the tester expect to have seen?",
        steps: [
          "Split the process into stages. Let $T_k$ be the draws needed to see a new class when $k-1$ classes have been seen. Then the chance of a new class on each draw is $p_k=(50-k+1)/50$.",
          String.raw`The wait at each stage is geometric with mean $1/p_k=50/(50-k+1)$. By linearity, $\mathbb E[T]=\sum_{k=1}^{50}\frac{50}{50-k+1}=50\sum_{j=1}^{50}\frac1j=50H_{50}$.`,
          String.raw`$H_{50}\approx4.4992$, so $\mathbb E[T]\approx224.96$, about 225 draws. In general $\mathbb E[T]\approx n(\ln n+0.5772)$, so doubling the number of classes slightly more than doubles the cost.`,
          String.raw`Distinct classes after 100 draws. Let $Y_c$ indicate that class $c$ appears. Then $P(Y_c=1)=1-(49/50)^{100}\approx1-0.1326=0.8674$, so $\mathbb E[\text{distinct}]=50\times0.8674\approx43.37$.`,
          "Sanity: 100 draws give 100 samples, but only about 43 distinct classes, so duplicates are common. The last few classes are the expensive ones, because the final stage alone needs 50 draws on average."
        ],
        result: String.raw`About 225 draws are needed on average to see all 50 classes, and 100 draws reveal only about 43.4 of them. Random sampling is wasteful for coverage. If coverage matters (test generation, active learning over rare classes), use stratified or systematic sampling, or budget a few times $n\ln n$ draws.`
      }
    ],
    takeaway: "The expected value may never occur on a single trial, and linearity does not extend to products or nonlinear functions in general.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Expected matching birthdays versus the chance of any match",
        question: "There are 30 people with independent, uniformly distributed birthdays over 365 days. What is the expected number of pairs with the same birthday? What is the probability that at least one such pair exists? Why can the expected count exceed 1 while the probability of a match stays well below 1?",
        hint: "There are C(30,2) pairs, each matching with probability 1/365. For the probability of any match, use the complement of all birthdays distinct.",
        answer: [
          String.raw`For each of the $\binom{30}{2}=435$ pairs, the matching probability is $1/365$. By linearity $\mathbb E[\text{pairs}]=435/365\approx1.192$, even though the pair indicators are dependent.`,
          String.raw`No match: $\prod_{i=0}^{29}(1-i/365)\approx0.2937$. So $P(\ge1\text{ match})\approx0.7063$.`,
          "The expected count of 1.19 is an average over all outcomes, including those with several matching pairs (a triple of people with the same birthday contributes three pairs). The probability of at least one match counts each outcome once. Whenever matches cluster, the mean count exceeds the probability of at least one.",
          "Interviewers use this to check that you do not equate expected count with probability, and that you can use linearity even though the events are not independent."
        ]
      },
      {
        tag: "Real world · derivatives",
        title: "Linearity does not extend through nonlinear payoffs",
        question: String.raw`A stock ends the day at 90 or 110 with equal probability. A call option with strike 100 pays $\max(S-100,0)$. Compute $\mathbb E[S]$, the payoff at $\mathbb E[S]$, and $\mathbb E[\text{payoff}]$. Explain the gap. Does linearity still hold for a portfolio of 50% asset A and 50% asset B?`,
        hint: "Compute the average of the payoff, not the payoff of the average. The payoff function is convex, so think about Jensen's inequality.",
        answer: [
          String.raw`$\mathbb E[S]=\tfrac12(90)+\tfrac12(110)=100$, and the payoff evaluated at the mean is $\max(100-100,0)=0$.`,
          String.raw`The expected payoff is $\tfrac12\cdot0+\tfrac12\cdot10=5$. So $\mathbb E[g(S)]=5\ne g(\mathbb E[S])=0$.`,
          String.raw`The payoff $g(s)=\max(s-100,0)$ is convex, and Jensen's inequality states $\mathbb E[g(S)]\ge g(\mathbb E[S])$. The gap, 5, is the value of optionality: you keep the upside and skip the downside. It grows with volatility, which is why option prices increase with implied volatility.`,
          String.raw`Linearity applies to linear combinations only. For a portfolio with return $R=0.5R_A+0.5R_B$, $\mathbb E[R]=0.5\mathbb E[R_A]+0.5\mathbb E[R_B]$ holds for any dependence between the assets. The correlation affects the risk (variance) but not the expected return.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Expected number of records in a random sequence",
        question: "Items arrive in uniformly random order, 100 of them. An item is a record if it is larger than all earlier items. What is the expected number of records, and what is its standard deviation? Why is the variance easy to compute even though the record indicators look dependent?",
        hint: "The k-th item is a record when it is the largest among the first k items. The indicators for different positions turn out to be independent.",
        answer: [
          "Let $I_k$ indicate that item $k$ is the maximum of the first $k$. By symmetry the maximum of the first $k$ items is equally likely to be in any of the $k$ positions, so $P(I_k=1)=1/k$.",
          String.raw`By linearity, $\mathbb E[\text{records}]=\sum_{k=1}^{100}\tfrac1k=H_{100}\approx5.187$. About 5 records among 100 items: records become rare quickly, logarithmically.`,
          String.raw`The indicators $I_1,\dots,I_{100}$ are mutually independent (the relative rank of item $k$ among the first $k$ is independent of the order of the earlier items). So the variances add: $\operatorname{Var}=\sum_k\tfrac1k\left(1-\tfrac1k\right)=H_{100}-\sum_k\tfrac1{k^2}\approx5.187-1.635=3.552$, a standard deviation of about $1.885$.`,
          "A simulation of 40,000 random permutations gave mean 5.20 and variance 3.55. This is the mathematics behind the secretary problem (stop at the first record after observing 1/e of the candidates) and behind the expected number of times a quantity sets a new high in a random sequence."
        ]
      }
    ]
  },
  "c:variance-and-standard-deviation": {
    intro: "Variance is the average squared distance from the mean. Standard deviation is its square root, so it uses the same units as the original variable. A shift moves the mean without changing the spread; scaling by a multiplies standard deviation by the magnitude of a.",
    formula: String.raw`\operatorname{Var}(X)=\mathbb E[(X-\mu)^2]=\mathbb E[X^2]-\mu^2,\quad \mu=\mathbb E[X],\quad \operatorname{SD}(aX+b)=|a|\sqrt{\operatorname{Var}(X)}`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Derive Var(aX+b) and avoid the Var(X+X) trap",
        problem: String.raw`A fair die has $\mathbb E[X]=3.5$. An interviewer asks: "Compute $\operatorname{Var}(X)$. Prove $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. Then compare $\operatorname{Var}(2X+3)$, $\operatorname{Var}(X+X')$ for an independent second die $X'$, and $\operatorname{Var}(X+X)$. Which of these two sums has the larger variance, and why?"`,
        steps: [
          String.raw`Variance of one die: $\mathbb E[X^2]=\frac{1+4+9+16+25+36}{6}=\frac{91}{6}\approx15.167$, so $\operatorname{Var}(X)=\frac{91}{6}-3.5^2=\frac{91}{6}-\frac{49}{4}=\frac{35}{12}\approx2.917$, and the standard deviation is about $1.708$.`,
          String.raw`Proof of the scaling rule: $\mathbb E[aX+b]=a\mu+b$, so $aX+b-\mathbb E[aX+b]=a(X-\mu)$. Squaring and taking expectations gives $\operatorname{Var}(aX+b)=a^2\,\mathbb E[(X-\mu)^2]=a^2\operatorname{Var}(X)$. The shift $b$ drops out because it moves every value and the mean by the same amount.`,
          String.raw`$\operatorname{Var}(2X+3)=4\times\tfrac{35}{12}=\tfrac{35}{3}\approx11.67$, with standard deviation $2\times1.708=3.416$.`,
          String.raw`Independent second die: for independent variables $\operatorname{Var}(X+X')=\operatorname{Var}(X)+\operatorname{Var}(X')=\tfrac{35}{6}\approx5.83$, because the covariance is zero.`,
          String.raw`Same die twice: $X+X=2X$, so $\operatorname{Var}(X+X)=4\operatorname{Var}(X)=\tfrac{35}{3}\approx11.67$. The general formula $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)$ gives the same,           with $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$.`,
          String.raw`Check by definition: $\operatorname{Var}(X)=\tfrac16\left[2(2.5^2)+2(1.5^2)+2(0.5^2)\right]=\tfrac{17.5}{6}=\tfrac{35}{12}$, the same as the shortcut formula $\mathbb E[X^2]-\mathbb E[X]^2$.`,
          String.raw`Scaling to sums of $n$ dice: ten independent dice have variance $10\times\tfrac{35}{12}\approx29.2$ and standard deviation $5.40$, but ten copies of one die have variance $100\times\tfrac{35}{12}\approx291.7$ and standard deviation $17.1$. Independence makes the spread grow like $\sqrt n$, and perfect dependence makes it grow like $n$.`
        ],
        result: String.raw`$\operatorname{Var}(X)=35/12$, $\operatorname{Var}(2X+3)=35/3$, $\operatorname{Var}(X+X')=35/6$ and $\operatorname{Var}(X+X)=35/3$. Adding a perfectly correlated copy doubles the standard deviation, while adding an independent copy multiplies it by only $\sqrt2$. This is the basic reason diversification reduces risk and double-counting increases it.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Volatility of a two-asset portfolio and the diversification benefit",
        problem: String.raw`Two assets have annual volatilities of 20% and 30% and correlation $\rho$. A fund holds 50% in each. What is the portfolio volatility for $\rho=0.3$? How does it vary between $\rho=-0.5$ and $\rho=1$? What weights minimize the volatility at $\rho=0.3$?`,
        steps: [
          String.raw`For weights $w_1,w_2$: $\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho\sigma_1\sigma_2$. The cross term is the covariance contribution.`,
          String.raw`With $w_1=w_2=0.5$: $\sigma_p^2=0.25(0.04)+0.25(0.09)+2(0.25)\rho(0.06)=0.0325+0.03\rho$.`,
          String.raw`For $\rho=0.3$: $0.0325+0.009=0.0415$, so $\sigma_p=\sqrt{0.0415}\approx20.37\%$. At $\rho=0$ it is $18.03\%$, at $\rho=-0.5$ it is $13.23\%$, and at $\rho=1$ it is exactly $25\%$ (the average of 20% and 30%, no diversification).`,
          String.raw`Minimum variance weight on asset 1: $w_1^*=\dfrac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}=\dfrac{0.09-0.018}{0.04+0.09-0.036}=\dfrac{0.072}{0.094}\approx0.766$.`,
          String.raw`At those weights the variance is about $0.03485$, a volatility of $18.67\%$. That is below the 20% volatility of the less risky asset on its own,           so adding the riskier asset lowered the risk.`,
          String.raw`Dollar view for a 10 million dollar fund: one standard deviation of annual loss is about 2.04 million at $\rho=0.3$ and 2.5 million at $\rho=1$. In a crisis where correlation jumps to $0.9$, $\sigma_p^2=0.0325+0.027=0.0595$, so volatility rises to $24.4\%$, wiping out most of the diversification benefit.`
        ],
        result: String.raw`The 50/50 portfolio has about 20.4% volatility at $\rho=0.3$, and between 13.2% and 25% across the correlation range. The minimum-variance mix holds 77% in the lower-volatility asset and gets 18.7%. Risk is not additive: the diversification benefit comes entirely from the correlation term, and it shrinks in crises when correlations rise toward 1.`
      }
    ],
    takeaway: "Variances of sums need covariance terms unless the variables are uncorrelated; standard deviations do not generally add.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Chebyshev versus the truth for 100 coin flips",
        question: String.raw`A fair coin is flipped 100 times and $S$ counts the heads. What are $\mathbb E[S]$ and $\operatorname{Var}(S)$? Use Chebyshev's inequality to bound $P(|S-50|\ge15)$, compare with the exact value, and explain what the gap means.`,
        hint: "S is a sum of 100 independent Bernoulli(1/2) variables, so variances add. Chebyshev says P(|S - mean| >= k) <= Var / k^2.",
        answer: [
          String.raw`Each flip has variance $\tfrac12\cdot\tfrac12=\tfrac14$, and independence makes variances add: $\mathbb E[S]=50$, $\operatorname{Var}(S)=25$ and $\sigma=5$.`,
          String.raw`Chebyshev: $P(|S-50|\ge15)\le\dfrac{25}{15^2}=\dfrac{25}{225}\approx0.111$.`,
          String.raw`Exact: $P(|S-50|\ge15)=2\,P(S\ge65)\approx0.00352$. The bound is about 32 times too large.`,
          "Chebyshev uses only the mean and variance, so it must hold for every distribution with those moments, including very skewed ones. The truth here is tiny because the sum of many independent flips is nearly Gaussian, giving a tail of about 2 x 0.0018 at three standard deviations. Use Chebyshev for guaranteed but loose bounds, and Chernoff-Hoeffding or the normal approximation for sharper ones."
        ]
      },
      {
        tag: "Real world · deep learning",
        title: "Minibatch gradient noise and correlated examples",
        question: String.raw`Per-example gradient components have variance $\sigma^2=4$. For a minibatch mean of $B$ independent examples, what is the standard deviation of the gradient estimate at $B=32$ and $B=128$? Then suppose examples in a batch have pairwise correlation $\rho=0.1$ (for example near-duplicate data). What is the variance of the batch mean at $B=128$, and what happens as $B\to\infty$?`,
        hint: "For independent examples, Var of a mean is sigma squared over B. With equal pairwise correlation rho, the variance of a sum has B(B-1) covariance terms.",
        answer: [
          String.raw`Independent: $\operatorname{Var}=\sigma^2/B$. For $B=32$, $\sqrt{4/32}\approx0.354$. For $B=128$, $\sqrt{4/128}\approx0.177$. Quadrupling the batch halves the noise standard deviation.`,
          String.raw`Correlated: $\operatorname{Var}\!\left(\tfrac1B\sum g_i\right)=\tfrac1{B^2}\left[B\sigma^2+B(B-1)\rho\sigma^2\right]=\sigma^2\left[\tfrac1B+\left(1-\tfrac1B\right)\rho\right]$.`,
          String.raw`At $B=128$, $\rho=0.1$: $4\left[\tfrac1{128}+\tfrac{127}{128}(0.1)\right]=4(0.0078+0.0992)\approx0.428$, a standard deviation of $0.654$, which is 3.7 times the independent value of $0.177$.`,
          String.raw`As $B\to\infty$ the variance tends to $\rho\sigma^2=0.4$, a standard deviation of $0.632$. Beyond a point extra batch size buys almost nothing, because the correlated part of the noise does not average out.`,
          "Practical lesson: deduplicate data, shuffle well and increase diversity rather than only raising batch size. The same formula governs the variance of an average of correlated forecasts or of Monte Carlo draws from a Markov chain."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Why the sample variance divides by n minus 1",
        question: String.raw`Let $X_1,\dots,X_n$ be independent with mean $\mu$ and variance $\sigma^2$, and let $\bar X$ be their mean. Show that $\mathbb E\left[\sum_i(X_i-\bar X)^2\right]=(n-1)\sigma^2$, so dividing by $n$ underestimates the variance. What is the bias at $n=5$, and why does the mean of 5 observations explain it?`,
        hint: "Expand the sum of squares as the sum of X_i^2 minus n times Xbar squared, then take expectations using E[X^2] = sigma^2 + mu^2 and Var of Xbar = sigma^2 / n.",
        answer: [
          String.raw`Expand: $\sum_i(X_i-\bar X)^2=\sum_iX_i^2-n\bar X^2$.`,
          String.raw`Expectations: $\mathbb E[X_i^2]=\sigma^2+\mu^2$ and $\mathbb E[\bar X^2]=\operatorname{Var}(\bar X)+\mu^2=\sigma^2/n+\mu^2$. So $\mathbb E\left[\sum_i(X_i-\bar X)^2\right]=n(\sigma^2+\mu^2)-n\left(\tfrac{\sigma^2}n+\mu^2\right)=(n-1)\sigma^2$.`,
          String.raw`Dividing by $n$ gives an estimator with mean $\tfrac{n-1}n\sigma^2$, so for $n=5$ it averages $0.8\sigma^2$. A simulation of 400,000 samples of size 5 from a standard normal gave a mean of $0.800$ for the divide-by-$n$ version and $1.000$ for the divide-by-$(n-1)$ version.`,
          "The reason: the deviations are measured from the sample mean, which was fitted to the same data and sits closer to the points than the true mean does. One degree of freedom is used up by estimating the mean. The unbiased estimator uses n - 1; note that the sample standard deviation is still slightly biased low, since the square root is concave."
        ]
      }
    ]
  },
  "c:bernoulli-binomial-and-categorical": {
    intro: "Bernoulli models one zero-or-one trial, and binomial counts successes in a fixed number of independent Bernoulli trials with the same success probability. A categorical variable models one draw from a list of mutually exclusive labels, which need not be ordered.",
    formula: String.raw`\begin{aligned}P(B=1)&=p,\quad P(B=0)=1-p,\\ P(X=k)&=\binom nk p^k(1-p)^{n-k}\quad(X\sim\operatorname{Bin}(n,p)),\\ P(Y=j)&=p_j,\quad \sum_jp_j=1.\end{aligned}`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "The chevalier's two bets: at least one six, at least one double six",
        problem: "A gambler reasons that rolling one die 4 times to get at least one six, and rolling two dice 24 times to get at least one double six, should be equally good bets, since $4/6=24/36$. An interviewer asks: \"Compute both exactly. Find the smallest number of rolls of a pair of dice for which the double-six bet becomes favorable, and explain the flaw in the gambler's reasoning.\"",
        steps: [
          "Each roll is a Bernoulli trial. For one die, $p=1/6$ per roll. The number of sixes in 4 independent rolls is Binomial$(4,1/6)$.",
          String.raw`Use the complement: $P(\text{at least one six})=1-P(\text{none})=1-(5/6)^4\approx1-0.4823=0.5177$.`,
          String.raw`For a pair of dice, $p=1/36$ per roll. With 24 rolls: $P=1-(35/36)^{24}\approx1-0.5086=0.4914$. The first bet wins slightly more than half the time and the second slightly less.`,
          String.raw`Smallest favorable $n$: solve $1-(35/36)^n>1/2$, i.e. $n>\ln0.5/\ln(35/36)\approx24.6$. So $n=25$ gives $1-(35/36)^{25}\approx0.5055$.`,
          String.raw`Rare-event shortcut: $1-e^{-np}$ with $np=24/36$ gives $0.4866$, within $0.005$ of the exact $0.4914$. With $n=4,\ p=1/6$ the same approximation gives $0.4866$ for the single die, versus the exact $0.5177$, so the approximation is poorer when $p$ is not small.`,
          "The flaw: the expected number of hits is $np$, which is $4/6$ and $24/36$, equal. But expectation is not the probability of at least one hit. Hits can come in multiples, so the probability grows more slowly than $np$."
        ],
        result: String.raw`The probabilities are $0.5177$ and $0.4914$, and 25 rolls are needed to make the double-six bet favorable. For rare events, $P(\ge1)\approx1-e^{-np}$, which is why equal expected counts give nearly equal, but not identical, probabilities. This is the problem that helped start probability theory.`
      },
      {
        tag: "Real world · classification losses",
        title: "Cross-entropy as the negative log-likelihood of Bernoulli and categorical models",
        problem: "A fraud model outputs probabilities $0.9,0.2,0.6,0.05$ for four transactions whose true labels are $1,0,1,0$. Compute the binary cross-entropy for each, the average loss, and compare with a constant predictor. Then compute the loss for a three-class softmax output $(0.7,0.2,0.1)$ when the true class is 2.",
        steps: [
          String.raw`Model each label as Bernoulli($p_i$): the likelihood is $p_i^{y_i}(1-p_i)^{1-y_i}$. The negative log-likelihood is $-y_i\ln p_i-(1-y_i)\ln(1-p_i)$, which is binary cross-entropy.`,
          String.raw`Per-example losses: $-\ln0.9=0.105$, $-\ln0.8=0.223$ (label 0, so we use $1-0.2$), $-\ln0.6=0.511$, $-\ln0.95=0.051$.`,
          String.raw`Sum $=0.891$ and the mean $=0.2227$. The product of the four likelihoods is $e^{-0.891}\approx0.410$; minimizing mean cross-entropy is the same as maximizing the likelihood of the data.`,
          String.raw`Baseline: the maximum-likelihood constant predictor is the base rate $\hat p=\text{(number of ones)}/n=2/4=0.5$, with loss $\ln2\approx0.693$. The model's $0.223$ is much better.`,
          String.raw`Categorical case: the likelihood of true class $j$ is $p_j$, so the loss is $-\ln p_j=-\ln0.2\approx1.609$. For the true class 1 it would be $-\ln0.7=0.357$. Only the probability assigned to the true class enters the loss.`
        ],
        result: "Mean binary cross-entropy is 0.223 against a 0.693 baseline, and the three-class loss for the true class 2 is 1.609. Cross-entropy is not an arbitrary choice: it is the negative log-likelihood of Bernoulli (two classes) or categorical (several classes) data, and a binomial with $n$ trials is the same likelihood up to a constant. Perfect confidence in a wrong class makes the loss infinite, which is why predictions are clipped or computed from logits."
      }
    ],
    takeaway: "A varying success probability or dependence between trials generally invalidates the binomial PMF.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Quality control: at most one defect in a sample of 20",
        question: "A factory's chips are defective independently with probability 0.03. In a sample of 20 chips, what is the probability of at most one defective chip? What are the expected number and the standard deviation of defects? Why would a Poisson approximation work here?",
        hint: "Add the masses for 0 and 1 defects from the binomial formula. Mean is np, variance is np(1-p).",
        answer: [
          String.raw`$P(0)=0.97^{20}\approx0.5438$ and $P(1)=20(0.03)(0.97)^{19}\approx0.3364$, so $P(\le1)\approx0.8802$.`,
          "Mean $np=0.6$ and variance $np(1-p)=20(0.03)(0.97)=0.582$, a standard deviation of $0.763$.",
          String.raw`A Poisson($0.6$) model gives $P(\le1)=e^{-0.6}(1+0.6)\approx0.8781$, within 0.002 of the exact value. The approximation works when $n$ is large and $p$ small, because the variance $np(1-p)$ is then close to the mean $np$.`,
          "About 12% of batches of 20 contain two or more defects. A control rule such as 'reject if two or more defects are found' therefore rejects 12% of good production, which the plant must weigh against the cost of missing a worse process."
        ]
      },
      {
        tag: "Real world · A/B testing",
        title: "Confidence interval for a conversion rate and the sample size you need",
        question: String.raw`A page converts 120 of 1000 visitors. Give a 95% Wald confidence interval for the conversion rate, compare with the Wilson interval, and find how many visitors are needed to estimate the rate to within $\pm1$ percentage point.`,
        hint: "The count is Binomial(n, p). Estimate p by the sample proportion, and use the standard error sqrt(p(1-p)/n). Solve 1.96 times the standard error equal to 0.01 for n.",
        answer: [
          String.raw`$\hat p=0.12$ and $\widehat{SE}=\sqrt{0.12\times0.88/1000}\approx0.01028$. The Wald interval is $0.12\pm1.96\times0.01028=[0.0999,\ 0.1401]$.`,
          String.raw`The Wilson interval is $[0.1013,\ 0.1416]$, shifted slightly upward and always inside $[0,1]$. At this $n$ and $p$ the two are close; they diverge for small samples or rates near 0 or 1, where Wald can fail badly.`,
          String.raw`For a half-width of $0.01$: $n\ge\dfrac{1.96^2\,\hat p(1-\hat p)}{0.01^2}=\dfrac{3.8416\times0.1056}{0.0001}\approx4057$ visitors. The binomial variance is largest at $p=0.5$, so a planning rule of thumb that ignores the rate uses $n\approx9604$.`,
          "The interval describes uncertainty about the true rate, not about the next visitor. Halving the interval width needs four times the visitors."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Probability that a binomial is even",
        question: String.raw`Let $X\sim\text{Bin}(n,p)$. Prove that $P(X\text{ even})=\tfrac12\bigl(1+(1-2p)^n\bigr)$. Evaluate it for $n=10$ and $p=0.1$, and explain what happens as $n$ grows or as $p=1/2$.`,
        hint: "Expand (q+p)^n and (q-p)^n with the binomial theorem, with q = 1 - p. One sum has all terms positive, the other alternates in sign.",
        answer: [
          String.raw`With $q=1-p$: $(q+p)^n=\sum_k\binom nkp^kq^{n-k}=1$ and $(q-p)^n=\sum_k\binom nk(-p)^kq^{n-k}=\sum_k(-1)^kP(X=k)$.`,
          String.raw`The alternating sum equals $P(X\text{ even})-P(X\text{ odd})$. Together with $P(X\text{ even})+P(X\text{ odd})=1$ we get $P(X\text{ even})=\tfrac12\left(1+(q-p)^n\right)=\tfrac12\left(1+(1-2p)^n\right)$.`,
          String.raw`For $n=10$, $p=0.1$: $(0.8)^{10}\approx0.1074$, so $P(\text{even})\approx0.5537$. Summing the PMF over $k=0,2,\dots,10$ gives the same value.`,
          String.raw`As $n$ grows with $0<p<1$, $|1-2p|<1$ so $(1-2p)^n\to0$ and the probability tends to $1/2$. When $p=1/2$ it is exactly $1/2$ for every $n\ge1$. Parity becomes uniform, which is why the parity bit of many noisy bits carries no information.`
        ]
      }
    ]
  },
  "c:poisson-and-exponential": {
    intro: "A homogeneous Poisson process models events at a constant rate λ per time unit, with independent counts in disjoint time intervals. The event count in a fixed interval is Poisson, while the waiting time to the next event is exponential. The probability of waiting past t equals the probability of zero events before t.",
    formula: String.raw`P(N_t=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad P(T>t)=e^{-\lambda t},\qquad \mathbb E[T]=1/\lambda`,
    visual: {kind:"plot",x:"Minutes",y:"Chance of no arrival yet",series:[{label:"Rate 2 per minute",points:[[0,1],[0.25,0.6065],[0.5,0.3679],[0.75,0.2231],[1,0.1353],[1.5,0.0498],[2,0.0183]]}],caption:"The survival function falls by the same ratio over every equal time increment."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Competing Poisson order flows: who trades next, and how long do we wait?",
        problem: "Buy orders arrive as a Poisson process at 2 per minute and sell orders as an independent Poisson process at 3 per minute. An interviewer asks: \"What is the probability that no order at all arrives in the next 30 seconds? What is the probability that the next order is a buy? If a full minute has already passed with no order, what is the chance that you still wait another 30 seconds?\"",
        steps: [
          String.raw`Superposition: independent Poisson streams add, so all orders form a Poisson process with rate $\lambda=2+3=5$ per minute. The wait to the next order is exponential with rate 5 and mean $1/5$ minute, or 12 seconds.`,
          String.raw`No order in 30 seconds: the count in a window of length $t=0.5$ is Poisson with mean $\lambda t=2.5$, so $P(N=0)=e^{-2.5}\approx0.0821$. This is also $P(T>0.5)$ for the exponential wait.`,
          String.raw`Which side trades next: the two waiting times are independent exponentials with rates 2 and 3. The probability that the first one is smaller is $\dfrac{\lambda_B}{\lambda_B+\lambda_S}=\dfrac25=0.4$. This is also the probability for the thinned process: each arriving order is a buy with probability $2/5$, independent of when it arrives.`,
          String.raw`Memorylessness: $P(T>s+t\mid T>s)=\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. The quiet minute carries no information, so the answer is again $e^{-2.5}\approx0.0821$.`,
          String.raw`Sanity check: the mean wait of 12 seconds and a probability of 8.2% of waiting past 30 seconds are consistent. An exponential has a heavy right tail relative to its mean, since $P(T>\text{mean})=e^{-1}\approx0.37$.`
        ],
        result: "The chance of silence for 30 seconds is about 8.2%, the next order is a buy with probability 0.4 (a sell with 0.6), and the 8.2% does not change after a long quiet spell. The practical consequences: a quiet market does not make an order \"due\", and signals should be modeled per arrival, with side and timing separately."
      },
      {
        tag: "Real world · site reliability",
        title: "Weekly incident counts: Poisson, then overdispersion",
        problem: "An engineering team averages 2 production incidents per week. A manager sets a policy: a week with 5 or more incidents triggers a review. Under a Poisson model, how often will that happen in a year? Historical data show the weekly variance is 6, three times the mean. How does that change the answer, and which model is better?",
        steps: [
          String.raw`Poisson model with $\lambda=2$: $P(0)=e^{-2}\approx0.1353$ and $P(N\ge5)=1-\sum_{k=0}^4e^{-2}2^k/k!\approx0.0527$.`,
          String.raw`Over 52 weeks that is about $52\times0.0527\approx2.7$ reviews per year, with each week treated as independent.`,
          "Check the Poisson assumption: a Poisson variable has variance equal to its mean. The observed variance 6 against mean 2 gives a dispersion index of 3, so the data are overdispersed (incidents cluster, for example because one root cause produces several alerts).",
          String.raw`A negative binomial with mean $\mu=2$ and variance $6$ matches both. Its size parameter is $r=\mu^2/(\sigma^2-\mu)=4/4=1$, so it is a geometric distribution with $P(N\ge k)=(2/3)^k$.`,
          String.raw`$P(N\ge5)=(2/3)^5\approx0.1317$, so 52 weeks give about $6.8$ reviews, roughly 2.5 times the Poisson prediction.`,
          String.raw`Spacing of reviews: the average gap between review weeks is $1/0.0527\approx19$ weeks under Poisson but only $1/0.1317\approx7.6$ weeks under the overdispersed model, so a team that budgets for a review every few months would be badly surprised.`
        ],
        result: "The Poisson model predicts about 3 review weeks per year, while the overdispersed model that fits the observed variance predicts about 7. With the same mean, extra variance puts much more mass in the tail. Always compare the sample variance with the mean before choosing a Poisson model for counts, and use a negative binomial (or model the cause of clustering) when the variance is larger."
      }
    ],
    takeaway: "Match rate and time units. Bursty traffic or a time-varying rate need not satisfy this homogeneous process model.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Sums and thinning of Poisson counts",
        question: "A shop's Monday customers are Poisson with mean 4 and Tuesday's are independent Poisson with mean 6. What is the distribution of the two-day total, and what is the probability of at least 15? If each customer independently buys with probability 0.3, what is the distribution of the number of buyers over the two days, and what is the probability of zero buyers? Are the number of buyers and the number of non-buyers independent?",
        hint: "Independent Poisson variables add their means. Thinning a Poisson count by independent coin flips gives a Poisson with the mean multiplied by the keep probability.",
        answer: [
          String.raw`The total is Poisson with mean $4+6=10$. This follows from the convolution of the two PMFs, or from the moment generating function $e^{\lambda(e^s-1)}$ which multiplies as the means add.`,
          String.raw`$P(N\ge15)=1-P(N\le14)\approx0.0835$ for a Poisson with mean 10.`,
          String.raw`Thinning: the number of buyers is Poisson with mean $10\times0.3=3$, so $P(\text{no buyers})=e^{-3}\approx0.0498$. The non-buyers are Poisson with mean 7.`,
          "Buyers and non-buyers are independent, even though they come from the same total. This is special to the Poisson distribution; for a fixed total (a binomial split) they would be perfectly negatively dependent. Interviewers use it to test whether you know that splitting a Poisson process gives independent Poisson processes."
        ]
      },
      {
        tag: "Real world · LLM serving",
        title: "Batch sizes from Poisson request arrivals",
        question: "An inference server receives requests as a Poisson process at 50 per second and groups requests that arrive in each 100 ms window into one batch. The GPU can take at most 8 requests per batch. What is the distribution of the batch size, how often does a window overflow, and how often is it empty? What changes with a 20 ms window?",
        hint: "The number of arrivals in a window of length t is Poisson with mean (rate)(t). Overflow means more than 8 arrivals. Be careful to use the window length in seconds.",
        answer: [
          String.raw`Window 100 ms $=0.1$ s, so the mean is $50\times0.1=5$ requests, with standard deviation $\sqrt5\approx2.24$.`,
          String.raw`Overflow: $P(N>8)=1-P(N\le8)\approx0.0681$, so about 6.8% of windows exceed the GPU's capacity despite a mean of only 5. Empty window: $P(N=0)=e^{-5}\approx0.0067$.`,
          String.raw`A 20 ms window gives mean $1$. Then $P(N\ge4)\approx0.019$, so a batch of 4 or more is rare and average batching efficiency is low. The cost of the shorter window is lower latency but less amortization of GPU cost.`,
          "Variance equals the mean, so batch sizes fluctuate substantially. Real traffic is usually burstier than Poisson (overdispersed), so the true overflow rate is higher; measure the variance of arrival counts before sizing the queue."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "The inspection paradox: why your wait is longer than average",
        question: "Buses arrive as a Poisson process with one bus per 10 minutes on average. You walk to the stop at a random time. What is your expected wait for the next bus? What is the expected length of the gap between buses that contains your arrival? Why is it not 10 minutes, and what is the relation to the memoryless property?",
        hint: "Looking backwards in time, the process is also Poisson. Alternatively, a randomly chosen moment is more likely to fall in a long gap, so the gap that contains it is length-biased.",
        answer: [
          "By memorylessness the time to the next bus is exponential with mean $10$ minutes, regardless of when the last bus came.",
          "Looking backward from your arrival, the time since the previous bus is also exponential with mean 10 minutes (the process is reversible). So the gap that contains you has expected length $10+10=20$ minutes, twice the average gap.",
          String.raw`Length bias: a typical gap has density $\lambda e^{-\lambda x}$, but the chance that a random time falls in a gap is proportional to its length. The containing gap has density $\propto x\lambda e^{-\lambda x}$, which is a Gamma(2, $\lambda$) with mean $2/\lambda=20$ minutes. A simulation of 100,000 random arrival times gave a mean containing gap of $20.0$ and a mean wait of $10.0$.`,
          "This is the inspection paradox (waiting-time paradox): sampling by time oversamples long intervals. It also explains why your friends have on average more friends than you do, why the average class size experienced by students exceeds the average class size, and why survey-based job durations are biased long. It is a trap for any analysis that samples by exposure time."
        ]
      }
    ]
  },
  "c:uniform-normal-and-beta": {
    intro: "A continuous uniform distribution gives equal density everywhere on a bounded interval. A normal distribution is symmetric around its mean and uses variance to set its spread. A beta distribution has support between zero and one and two positive shape parameters, making it useful for representing uncertainty about proportions.",
    formula: String.raw`\begin{aligned}f_{\rm Unif}(x)&=\frac1{b-a}\quad(a\le x\le b),\\ f_{\rm Normal}(x)&=\frac{e^{-(x-\mu)^2/(2\sigma^2)}}{\sqrt{2\pi}\sigma},\\ f_{\rm Beta}(x)&=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)}\quad(0<x<1).\end{aligned}`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Order statistics of uniforms are beta variables",
        problem: "Draw 5 independent values from the uniform distribution on $[0,1]$ and sort them. An interviewer asks: \"What is the distribution of the median (the third smallest)? What is the probability that it exceeds $0.7$? What are the mean and variance of the second smallest? Justify the distribution from first principles.\"",
        steps: [
          String.raw`For the $k$-th smallest value to land in $[x,x+dx]$, exactly $k-1$ of the others must fall below $x$, one must land in $dx$, and $n-k$ must fall above. Counting the choices gives the density $\dfrac{n!}{(k-1)!(n-k)!}x^{k-1}(1-x)^{n-k}$, which is Beta$(k,\,n-k+1)$.`,
          "For the median of five ($n=5$, $k=3$) the density is $30x^2(1-x)^2$, the Beta$(3,3)$ distribution, symmetric around $0.5$.",
          String.raw`Tail probability: integrate $30x^2(1-x)^2$ to get the CDF $F(x)=10x^3-15x^4+6x^5$. At $0.7$: $F=3.43-3.6015+1.0084=0.8369$, so $P(\text{median}>0.7)=1-0.8369\approx0.1631$.`,
          String.raw`The second smallest ($k=2$) is Beta$(2,4)$. The mean of Beta$(\alpha,\beta)$ is $\alpha/(\alpha+\beta)=2/6=\tfrac13$, and the variance is $\dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}=\dfrac{8}{36\times7}\approx0.0317$, a standard deviation of $0.178$.`,
          String.raw`Sanity check: the $k$-th smallest of $n$ uniforms has mean $k/(n+1)$, which spreads the sorted values evenly at $\tfrac16,\tfrac26,\dots,\tfrac56$. A simulation of 300,000 samples gave $0.1618$ for the tail probability and $0.3333$ for the mean of the second smallest.`
        ],
        result: String.raw`The median of five uniforms is Beta$(3,3)$ with $P(>0.7)\approx0.163$, and the second smallest is Beta$(2,4)$ with mean $1/3$ and variance $0.0317$. This links uniform sampling to the beta family and is the basis of nonparametric confidence intervals for quantiles, which use order statistics and beta tail probabilities.`
      },
      {
        tag: "Real world · ad click-through rate",
        title: "A beta prior for a click rate, with shrinkage for new ads",
        problem: "Historically, ads have a click rate near 2%. Encode this as a Beta$(2,98)$ prior. A campaign gets 30 clicks in 1000 impressions. What is the posterior mean, a 95% credible interval, and the probability that its true rate exceeds 2.5%? Then a brand-new ad gets 3 clicks in 50 impressions; compare its raw and shrunk estimates.",
        steps: [
          String.raw`The beta is conjugate to the binomial likelihood. Prior $\propto p^{1}(1-p)^{97}$ times likelihood $p^{30}(1-p)^{970}$ gives a posterior $\propto p^{31}(1-p)^{1067}$, which is Beta$(2+30,\ 98+970)=$ Beta$(32,1068)$.`,
          String.raw`Posterior mean: $\dfrac{32}{1100}\approx0.02909$. It sits between the prior mean $0.02$ and the raw rate $0.03$, much closer to the data because 1000 impressions outweigh the prior's pseudo-count of 100.`,
          String.raw`The central 95% credible interval is about $[0.0200,\ 0.0398]$. The probability that the rate exceeds 2.5% is $P(p>0.025)\approx0.785$, from the beta tail.`,
          String.raw`New ad: the raw rate is $3/50=6\%$, but the posterior is Beta$(5,145)$ with mean $5/150\approx3.33\%$. With little data the prior pulls the estimate strongly toward the historical 2%.`,
          String.raw`Interpretation: the prior acts as $\alpha+\beta=100$ pseudo-impressions. Its influence fades as real impressions accumulate: weight on the data is $n/(n+100)$, which is $0.91$ for $n=1000$ and $0.33$ for $n=50$.`
        ],
        result: "The posterior is Beta$(32,1068)$: mean 2.91%, 95% interval 2.0% to 4.0%, and a 79% chance the true rate is above 2.5%. The new ad is estimated at 3.3% rather than the noisy 6%. This shrinkage prevents the ranking from being dominated by lucky small samples, which is why it is used in ad ranking, recommender systems and baseball statistics."
      }
    ],
    takeaway: "Choose a support first: a normal variable can go outside the unit interval even when its mean lies inside it.",
    practice: [
      {
        tag: "Real world · manufacturing quality",
        title: "Process capability with a normal model",
        question: "A machine produces bolts whose diameter is normal with mean 10.00 mm and standard deviation 0.05 mm. The specification is 9.90 to 10.10 mm. What fraction is within spec, and how many parts per million are defective? After tool wear, the mean drifts to 10.02 mm with the same spread. What are the new fraction and defect rate?",
        hint: "Convert the limits to z-scores. For the drifted process, recenter the limits using the new mean.",
        answer: [
          String.raw`Centered: limits are at $z=\pm\dfrac{0.10}{0.05}=\pm2$. $P(|Z|\le2)\approx0.9545$, so about $4.55\%$ are out of spec, which is 45,500 parts per million.`,
          String.raw`Drifted: the limits are at $z=(9.90-10.02)/0.05=-2.4$ and $z=(10.10-10.02)/0.05=+1.6$. The in-spec probability is $\Phi(1.6)-\Phi(-2.4)\approx0.9452-0.0082=0.9370$.`,
          String.raw`So the defect rate rises to $6.30\%$, about 63,000 ppm, a 38% increase from a drift of only 0.4 standard deviations. The upper tail grows from $2.3\%$ to $5.5\%$, while the lower tail shrinks only from $2.3\%$ to $0.8\%$.`,
          "Because tails are asymmetric in their sensitivity to a shift, centering the process matters as much as reducing the spread. These tail areas are only as good as the normality assumption; real processes often have heavier tails."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Expected maximum of two independent normals",
        question: String.raw`Let $X$ and $Y$ be independent standard normals. Find $\mathbb E[\max(X,Y)]$ exactly. Do not integrate a double integral: use an identity for the maximum.`,
        hint: "Write max(x, y) as the average of x and y plus half the absolute difference. The difference of independent normals is normal.",
        answer: [
          String.raw`The identity $\max(x,y)=\dfrac{x+y}{2}+\dfrac{|x-y|}{2}$ holds for any numbers, since the gap is added on the larger side.`,
          String.raw`By linearity and symmetry, $\mathbb E\left[\tfrac{X+Y}{2}\right]=0$, so $\mathbb E[\max]=\tfrac12\mathbb E|X-Y|$.`,
          String.raw`$X-Y\sim N(0,2)$, with standard deviation $\sqrt2$. For $W\sim N(0,\sigma^2)$, $\mathbb E|W|=\sigma\sqrt{2/\pi}$. Hence $\mathbb E|X-Y|=\sqrt2\sqrt{2/\pi}=2/\sqrt\pi\approx1.128$.`,
          String.raw`So $\mathbb E[\max(X,Y)]=1/\sqrt\pi\approx0.5642$. A simulation of $10^6$ pairs gave $0.5636$. Notice it is positive although both means are zero: taking the best of several noisy options has a positive expected value. This is the winner's curse and the reason an estimate selected as the maximum is biased upward.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Laplace's rule of succession and the choice of prior",
        question: String.raw`A deployment passes 1000 consecutive validation batches with no failure. With a uniform prior on the failure-free probability $p$, what is the probability the next batch passes, and what is the probability that the next 100 all pass? Compare with the plug-in estimate $\hat p=1$ and with a Jeffreys Beta$(1/2,1/2)$ prior.`,
        hint: "With a Beta(1,1) prior and n successes in n trials, the posterior is Beta(n+1,1). The probability that k more succeed is the posterior mean of p^k.",
        answer: [
          String.raw`The posterior for $p$ is Beta$(1001,1)$. The next batch passes with probability equal to the posterior mean $1001/1002\approx0.9990$ (Laplace's rule of succession, $(n+1)/(n+2)$).`,
          String.raw`For the next 100 passes we need $\mathbb E[p^{100}]=\dfrac{B(1101,1)}{B(1001,1)}=\dfrac{1001}{1101}\approx0.9092$, the general result $(n+1)/(n+k+1)$. There is a 9% chance of at least one failure in the next 100 batches, even after 1000 clean ones.`,
          String.raw`The plug-in estimate $\hat p=1$ gives probability 1 for any number of future passes. That ignores parameter uncertainty and is dangerously overconfident.`,
          String.raw`With a Jeffreys prior the posterior is Beta$(1000.5,0.5)$ and $\mathbb E[p^{100}]\approx0.9535$. The answer depends on the prior: a prior that puts more mass near $p=1$ gives a more optimistic result. With a lot of data the prior matters less, but when the observed failure count is zero, the choice of prior drives the result, so it should be stated explicitly.`
        ]
      }
    ]
  },
  "c:functions-of-random-variables": {
    intro: "Applying a function g to a variable X creates another variable Y. To get its distribution, collect all inputs that map to the output event. In the discrete case add their probabilities; in the continuous case a cumulative probability can be easier to compute than the density directly.",
    formula: String.raw`P(Y=y)=\sum_{x:g(x)=y}P(X=x)\ \text{(discrete)},\qquad F_Y(y)=P(g(X)\le y),\quad Y=g(X)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Distribution of X squared for a uniform X, and the exponential from a uniform",
        problem: String.raw`Let $X\sim\text{Unif}(0,1)$. An interviewer asks: "Find the CDF and density of $Y=X^2$. Compute $\mathbb E[Y]$ and compare it with $(\mathbb E[X])^2$. Then show that $-\ln U$ has an exponential distribution for $U\sim\text{Unif}(0,1)$."`,
        steps: [
          String.raw`CDF method: for $0\le y\le1$, $F_Y(y)=P(X^2\le y)=P(X\le\sqrt y)=\sqrt y$, because $X$ is nonnegative and $F_X(x)=x$ on $[0,1]$.`,
          String.raw`Differentiate: $f_Y(y)=\dfrac{1}{2\sqrt y}$ on $(0,1)$. It is unbounded as $y\to0$ but integrable, since $\int_0^1\frac{dy}{2\sqrt y}=1$. Squaring pushes mass toward 0, since $X$ is below $0.5$ half the time and then $Y$ is below $0.25$.`,
          String.raw`Expectation, using the law of the unconscious statistician: $\mathbb E[Y]=\int_0^1x^2\,dx=\tfrac13$. Using the density instead gives $\int_0^1y\cdot\tfrac{1}{2\sqrt y}\,dy=\tfrac13$, the same. And $(\mathbb E[X])^2=\tfrac14$, so $\mathbb E[X^2]\ne(\mathbb E X)^2$. The difference $\tfrac1{12}=\operatorname{Var}(X)$.`,
          String.raw`Exponential: let $Y=-\ln U$, which is nonnegative. $P(Y>y)=P(-\ln U>y)=P(U<e^{-y})=e^{-y}$ for $y\ge0$. This is the survival function of an Exponential(1), so $Y\sim\text{Exp}(1)$ (and $-\ln U/\lambda$ is Exponential($\lambda$)).`,
          "The same method generalizes: for any continuous $X$ with CDF $F$ that is invertible, $F^{-1}(U)$ has distribution $F$. It underlies sampling in simulation libraries."
        ],
        result: String.raw`$F_Y(y)=\sqrt y$, $f_Y(y)=1/(2\sqrt y)$, $\mathbb E[X^2]=1/3$ versus $(\mathbb EX)^2=1/4$, and $-\ln U\sim\text{Exp}(1)$. When transforming a variable, work with the CDF first, since the density formula needs care at each step. The mean of a nonlinear function is not the function of the mean.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Lognormal prices: mean, median and a loss probability",
        problem: String.raw`A stock's one-year log return is normal, $R\sim N(0.08,\,0.20^2)$, and the end-of-year price is $S=S_0e^R$. What are the median and the mean of $S/S_0$? What is the probability of ending the year more than 20% below the starting price? Why is the mean above the median?`,
        steps: [
          String.raw`$g(R)=e^R$ is monotone, so the median passes straight through: $\text{median}(S/S_0)=e^{0.08}\approx1.0833$, an 8.3% gain.`,
          String.raw`The mean of a lognormal is $\mathbb E[e^R]=e^{\mu+\sigma^2/2}=e^{0.08+0.02}=e^{0.10}\approx1.1052$. This comes from the normal moment generating function, $\mathbb E[e^{tR}]=e^{\mu t+\sigma^2t^2/2}$ at $t=1$.`,
          String.raw`Loss probability: $S/S_0<0.8$ means $R<\ln0.8=-0.2231$. The standardized value is $z=\dfrac{-0.2231-0.08}{0.20}=-1.516$, so $P=\Phi(-1.516)\approx0.0648$.`,
          "A simulation of two million draws gave a mean of $1.1053$, a median of $1.0836$ and a loss probability of $0.0649$.",
          String.raw`Upside check: $P(S/S_0>1.2)$ needs $R>\ln1.2=0.1823$, so $z=\dfrac{0.1823-0.08}{0.20}=0.512$ and $P=1-\Phi(0.512)\approx0.304$. The chance of gaining more than 20% (30.4%) is much larger than the chance of losing more than 20% (6.5%), the asymmetry created by the exponential.`,
          String.raw`The mean exceeds the median because the exponential stretches the upside (a $+0.4$ log return gives $+49\%$) more than it compresses the downside (a $-0.4$ log return gives $-33\%$). The mean is pulled up by rare large gains.`
        ],
        result: String.raw`Median growth is 8.3%, mean growth is 10.5%, and there is a 6.5% chance of losing more than 20% in a year. By Jensen's inequality $\mathbb E[e^R]>e^{\mathbb E[R]}$. Log returns are the additive quantities, but investors experience prices, so risk statements must be converted through the transformation and never by simply exponentiating a mean.`
      }
    ],
    takeaway: "A non-injective function maps multiple inputs to one output. Do not drop one branch or apply a nonlinear function to the mean as a shortcut.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "The absolute value of a standard normal",
        question: String.raw`Let $Z\sim N(0,1)$ and $Y=|Z|$. Find the CDF and density of $Y$, $P(Y<1)$ and $\mathbb E[Y]$. Why can you not just substitute $Z=Y$ into the density?`,
        hint: "The map z to |z| is not one-to-one: both z and -z give the same y. Use P(|Z| <= y) = P(-y <= Z <= y).",
        answer: [
          String.raw`For $y\ge0$, $F_Y(y)=P(-y\le Z\le y)=2\Phi(y)-1$. Differentiating, $f_Y(y)=2\varphi(y)=\dfrac{2}{\sqrt{2\pi}}e^{-y^2/2}$ (the half-normal density).`,
          String.raw`$P(Y<1)=2\Phi(1)-1\approx0.6827$, the familiar "68%" within one standard deviation.`,
          String.raw`$\mathbb E[Y]=\int_0^\infty y\cdot2\varphi(y)\,dy=\dfrac{2}{\sqrt{2\pi}}\int_0^\infty ye^{-y^2/2}\,dy=\dfrac{2}{\sqrt{2\pi}}=\sqrt{2/\pi}\approx0.7979$.`,
          "Because the map is two-to-one, the density of Y must add the contributions from both preimages, z = y and z = -y; using only one of them gives half the correct density. The general change-of-variables formula is f_Y(y) = sum over preimages x of f_X(x) / |g'(x)|."
        ]
      },
      {
        tag: "Real world · operational risk",
        title: "Sampling heavy-tailed loss severities by inverse CDF",
        question: String.raw`Loss severities follow a Pareto distribution with scale $x_m=1$ (in millions) and shape $\alpha=3$, so $P(X>x)=x^{-3}$ for $x\ge1$. Derive a sampler from a uniform $U$, compute the sample for $U=0.9$, and find the mean and the probability of a loss above 10. What changes if $\alpha=2$?`,
        hint: "Set the CDF equal to U and solve for x. The mean is the integral of the survival function from 1 to infinity.",
        answer: [
          String.raw`The CDF is $F(x)=1-x^{-3}$. Set $F(x)=U$ and solve: $x=(1-U)^{-1/3}$. For $U=0.9$, $x=0.1^{-1/3}=10^{1/3}\approx2.154$ million.`,
          String.raw`Mean: $\mathbb E[X]=\int_0^\infty P(X>x)\,dx=1+\int_1^\infty x^{-3}dx=1+\tfrac12=1.5$ million. A sample of two million draws gave $1.501$.`,
          String.raw`$P(X>10)=10^{-3}=0.1\%$, one loss in a thousand exceeds 10 million. With a normal model of the same mean, such an event would be nearly impossible.`,
          String.raw`For $\alpha=2$ the mean is $2$ but the variance is infinite (the integral of $x^2\cdot x^{-3}$ diverges). With $\alpha\le1$ even the mean is infinite. Sample averages then converge very slowly and are dominated by the largest observation, so loss models for capital must be fit to the tail, with extreme value theory, instead of relying on moments.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "The ratio of two independent uniforms",
        question: String.raw`Let $U_1,U_2$ be independent $\text{Unif}(0,1)$ and $R=U_1/U_2$. Find the CDF of $R$, the median, $P(R>2)$ and $P(R\le1/2)$, and decide whether $\mathbb E[R]$ is finite.`,
        hint: "Draw the unit square and shade the region where u1 <= t u2. Split into t <= 1 and t > 1, and compute areas.",
        answer: [
          String.raw`$P(R\le t)=P(U_1\le tU_2)$ is the area of the part of the unit square below the line $u_1=tu_2$. For $t\le1$ the area is $\int_0^1tu_2\,du_2=t/2$.`,
          String.raw`For $t>1$ the complement is the area where $u_1>tu_2$, that is $u_2<u_1/t$, which is $\int_0^1u_1/t\,du_1=1/(2t)$. So $P(R\le t)=1-\dfrac1{2t}$.`,
          String.raw`The median solves $t/2=1/2$, so it is $1$. $P(R>2)=1/(2\cdot2)=1/4$ and $P(R\le1/2)=1/4$: the distribution is symmetric under $R\to1/R$, as it must be since $U_1/U_2$ and $U_2/U_1$ have the same law. A simulation of $10^6$ pairs gave $0.2502$ and $0.2497$.`,
          String.raw`Density: $1/2$ on $(0,1)$ and $1/(2t^2)$ on $(1,\infty)$. Then $\mathbb E[R]=\int_0^1\tfrac t2dt+\int_1^\infty\tfrac1{2t}dt=\tfrac14+\infty=\infty$. The tail of $R$ is too heavy for a mean, so a sample average of ratios does not stabilize. In practice, use medians, or take logarithms (the log of a ratio is a difference, which has finite moments).`
        ]
      }
    ]
  },
  "c:sums-of-random-variables-and-convolution": {
    intro: "A sum can reach the same value in many ways. Convolution builds the distribution of a sum of independent variables by pairing each possible first value with the second value needed to reach the target, then adding or integrating those contributions.",
    formula: String.raw`p_{X+Y}(s)=\sum_x p_X(x)p_Y(s-x),\qquad f_{X+Y}(s)=\int f_X(x)f_Y(s-x)\,dx\quad\text{under independence}`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Convolve dice: sums of two and three dice",
        problem: "An interviewer asks: \"Build the PMF of the sum of two fair dice by convolution, state $P(S=7)$, and then use it to find the PMF of the sum of three dice at 9 and at 10. The Grand Duke of Tuscany noticed that 10 appears slightly more often than 9 in sums of three dice. Prove he was right.\"",
        steps: [
          String.raw`Convolution formula for independent integer variables: $p_{X+Y}(s)=\sum_xp_X(x)\,p_Y(s-x)$. For two dice with $p=1/6$ on $1,\dots,6$, the term is $1/36$ whenever both $x$ and $s-x$ lie in $1,\dots,6$.`,
          String.raw`The number of valid $x$ is $s-1$ for $s\le7$ and $13-s$ for $s\ge7$. This gives counts $1,2,3,4,5,6,5,4,3,2,1$ for $s=2,\dots,12$, all over 36. So $P(S=7)=6/36=1/6$, the peak of a triangle.`,
          String.raw`Convolve again with a third die: $P(S_3=s)=\tfrac16\sum_{j=1}^6P(S_2=s-j)$. For $s=10$ the relevant two-dice sums are $4,\dots,9$ with counts $3,4,5,6,5,4$, total $27$, so $P(S_3=10)=\dfrac{27}{36\cdot6}=\dfrac{27}{216}=0.125$.`,
          String.raw`For $s=9$ the two-dice sums are $3,\dots,8$ with counts $2,3,4,5,6,5$, total $25$, so $P(S_3=9)=25/216\approx0.1157$.`,
          "Why 10 beats 9: each total can be written as six unordered triples. For 10: $(6,3,1)$ and $(5,4,1)$, $(5,3,2)$ with 6 orderings each, $(6,2,2)$, $(4,4,2)$, $(4,3,3)$ with 3 orderings each, which is $18+9=27$. For 9: $(6,2,1)$, $(5,3,1)$, $(4,3,2)$ with 6 orderings each, $(5,2,2)$, $(4,4,1)$ with 3 each, and $(3,3,3)$ with 1, which is $18+6+1=25$. The convolution counts ordered outcomes automatically."
        ],
        result: String.raw`$P(S_2=7)=1/6$, $P(S_3=10)=27/216=12.5\%$ and $P(S_3=9)=25/216\approx11.6\%$, so the Grand Duke was right by about one percentage point. The convolution always counts ordered outcomes, which is what avoids the classic mistake of counting unordered combinations as equally likely.`
      },
      {
        tag: "Real world · service latency",
        title: "Budgeting latency across two sequential calls",
        problem: "A request makes two sequential backend calls, each with latency uniformly distributed over 0 to 100 ms and independent. What is the distribution of the total latency, the probability it exceeds 150 ms, and how does a normal approximation compare? Each call has a 95th percentile of 95 ms. What is the 95th percentile of the total?",
        steps: [
          String.raw`The sum of two independent $\text{Unif}(0,100)$ variables has a triangular density on $[0,200]$: $f(s)=s/10^4$ for $s\le100$ and $(200-s)/10^4$ for $s\ge100$. This is the convolution $\int f(x)f(s-x)\,dx$, whose overlap length grows and then shrinks linearly.`,
          String.raw`Mean $=50+50=100$ ms. Variance $=2\times100^2/12\approx1667$, so the standard deviation is $\approx40.8$ ms. Means and variances add for independent variables.`,
          String.raw`Tail: for $s\ge100$ the survival function is $P(S>s)=\dfrac{(200-s)^2}{2\times10^4}$. At $s=150$: $\dfrac{2500}{20{,}000}=0.125$.`,
          String.raw`Normal approximation: $P(S>150)\approx1-\Phi\!\left(\dfrac{50}{40.8}\right)=1-\Phi(1.225)\approx0.110$. It underestimates the tail slightly because it ignores the hard cutoff, but the shapes match reasonably already with two terms.`,
          String.raw`95th percentile of the total: solve $\dfrac{(200-s)^2}{20{,}000}=0.05$, so $(200-s)^2=1000$ and $s=200-31.6\approx168.4$ ms.`,
          String.raw`Far tail: at $s=180$ the exact value is $20^2/20{,}000=0.02$ while the normal approximation gives $1-\Phi(1.96)\approx0.025$. So the normal curve is too thin at 150 ms but too fat near the hard cutoff at 200 ms, and it cannot be trusted for tail budgets with so few terms.`
        ],
        result: "The total is triangular on $[0,200]$ with mean 100 ms and standard deviation 40.8 ms, a 12.5% chance of exceeding 150 ms, and a 95th percentile of 168 ms. The sum of the two individual 95th percentiles is 190 ms, which overstates the total. Means and variances add, but percentiles do not, so end-to-end budgets must be computed from the distribution of the sum."
      }
    ],
    takeaway: "For dependent variables, use their joint probabilities along the same sum constraint, not the product of their marginals.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Sum of two binomials by convolution",
        question: String.raw`Let $X\sim\text{Bin}(3,\tfrac12)$ and $Y\sim\text{Bin}(2,\tfrac12)$ be independent. Compute $P(X+Y=2)$ by convolution and identify the distribution of $X+Y$. What happens if $Y$ has success probability $0.3$ instead?`,
        hint: "Sum over how many of the two successes come from X: P(X=k)P(Y=2-k). Compare with the Vandermonde identity.",
        answer: [
          String.raw`$P(X+Y=2)=\sum_{k=0}^2P(X=k)P(Y=2-k)=\tfrac18\cdot\tfrac14+\tfrac38\cdot\tfrac24+\tfrac38\cdot\tfrac14=\tfrac{1+6+3}{32}=\tfrac{10}{32}=0.3125$.`,
          String.raw`This equals $\binom52/2^5=10/32$, so $X+Y\sim\text{Bin}(5,\tfrac12)$. The convolution identity behind this is Vandermonde's: $\sum_k\binom3k\binom2{2-k}=\binom52$.`,
          String.raw`With the same $p$ the family is closed under addition: $\text{Bin}(n_1,p)+\text{Bin}(n_2,p)=\text{Bin}(n_1+n_2,p)$, since both count successes in independent trials of the same kind.`,
          "With p = 0.3 for Y the sum is no longer binomial (it is a Poisson-binomial). Its mean and variance still add (mean 1.5 + 0.6 = 2.1), but the PMF has no closed form. The condition 'same p' is the one people forget."
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "Diversification across four independent desks",
        question: "Four trading desks each have a daily P&L that is normal with mean 0 and standard deviation 1 million dollars, independent across desks. What is the distribution of the firm's total P&L? Compute the 99% value at risk (VaR) for the firm and compare with the sum of the four desks' stand-alone VaRs. What would the firm VaR be if the desks were perfectly correlated?",
        hint: "Independent normals add: means add and variances add. The 99% VaR of a zero-mean normal is 2.326 standard deviations.",
        answer: [
          String.raw`The sum of independent normals is normal: mean $0$, variance $4\times1^2=4$, standard deviation $2$ million.`,
          String.raw`The 99% VaR is $2.326\times\text{SD}$. For one desk it is $2.326$ million. For the firm with independence it is $2.326\times2=4.65$ million.`,
          String.raw`The sum of stand-alone VaRs is $4\times2.326=9.31$ million. That is also the firm VaR if the desks are perfectly correlated (SD of the total would then be $4$).`,
          "Independence gives a 50% reduction (4.65 versus 9.31), because standard deviation grows like the square root of the number of desks, not linearly. In practice desk correlations are positive and rise in stress, so the realized benefit is smaller. For normal variables VaR is subadditive; for heavy-tailed ones it can fail to be, which is a known weakness of VaR as a risk measure."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Can two loaded dice give a uniform sum?",
        question: String.raw`Two six-sided dice may be loaded in different ways, but are independent. Is it possible for their sum to be uniform over $\{2,3,\dots,12\}$? Prove your answer using generating functions.`,
        hint: "Encode each die as a polynomial in x. A sum of independent variables corresponds to a product of polynomials. Think about real roots of polynomials of odd degree.",
        answer: [
          String.raw`Let the dice have PMFs $a_i,b_i$ for faces $i=1,\dots,6$, with polynomials $A(x)=\sum a_ix^{i-1}$ and $B(x)=\sum b_ix^{i-1}$. The sum has generating polynomial $x^2A(x)B(x)$, so a uniform sum would require $A(x)B(x)=\tfrac1{11}\left(1+x+\cdots+x^{10}\right)$.`,
          String.raw`The extreme sums must have positive probability: $P(S=2)=a_1b_1=\tfrac1{11}$ and $P(S=12)=a_6b_6=\tfrac1{11}$. So $a_6>0$ and $b_6>0$, and each of $A$ and $B$ has degree exactly 5.`,
          "A real polynomial of odd degree has at least one real root. So $A(x)B(x)$ would have a real root.",
          String.raw`But $1+x+\cdots+x^{10}=\dfrac{x^{11}-1}{x-1}$ has roots only at the 11th roots of unity other than 1, and the only real 11th roots of unity are $\pm1$. The value $x=1$ gives 11 and $x=-1$ gives $1$, so it has no real root. (Numerically the ten roots are complex conjugate pairs.) This is a contradiction.`,
          "No loading of two dice produces a uniform sum on 2 to 12, even though many people expect one to exist. The argument depends on the target having 11 values, which makes the target polynomial of even degree 10 and without real roots, while each odd-degree factor must have one. For a target with an even number of values the obstruction disappears: a coin on {1,3} and a coin on {1,2} (probability 1/2 each) do give a uniform sum on 2 to 5, since 1 + x + x^2 + x^3 = (1 + x)(1 + x^2) has the real root -1."
        ]
      }
    ]
  },
  "c:conditional-expectation-and-the-law-of-total-exp": {
    intro: "Conditional expectation is the average inside a group specified by known information. As the group changes, that average is itself a random variable. The law of total expectation says that averaging the group means using the group probabilities recovers the overall mean.",
    formula: String.raw`\mathbb E[X]=\mathbb E[\mathbb E[X\mid G]]=\sum_g \mathbb E[X\mid G=g]P(G=g)\quad\text{for discrete }G`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Rolls until the first six, given that every roll is even",
        problem: "You roll a fair die repeatedly until a 6 appears. An interviewer asks: \"What is the expected number of rolls, conditional on every roll being even (that is, the rolls before the six are all 2 or 4)?\" Most candidates answer 3. Explain why that is wrong, derive the correct value, and compare with the unconditional expectation.",
        steps: [
          String.raw`Let $N$ be the number of rolls up to and including the first six, and $E$ the event that every roll in the sequence is even. Unconditionally $N$ is geometric with success probability $1/6$ and $\mathbb E[N]=6$.`,
          String.raw`For $N=n$ and $E$ to occur, the first $n-1$ rolls must be 2 or 4 (probability $2/6$ each) and the $n$-th a six. So $P(N=n,E)=(1/3)^{n-1}\cdot\tfrac16$.`,
          String.raw`Sum over $n$: $P(E)=\tfrac16\sum_{n\ge1}(1/3)^{n-1}=\tfrac16\cdot\tfrac{1}{1-1/3}=\tfrac14$. This is also easy to see directly: of the outcomes $\{1,3,5,6\}$ that stop the "even run", only 6 is good, so the chance is $1/4$.`,
          String.raw`Condition: $P(N=n\mid E)=\dfrac{(1/3)^{n-1}/6}{1/4}=\dfrac23\left(\dfrac13\right)^{n-1}$. This is a geometric distribution with success probability $2/3$, so $$\mathbb E[N\mid E]=\frac{1}{2/3}=\frac32.$$`,
          String.raw`The popular answer of 3 comes from treating each roll as uniform on $\{2,4,6\}$ (geometric with $p=1/3$). But the conditioning is on the whole sequence, which reweights it. Unconditionally $P(N=n)=(5/6)^{n-1}/6$, while $P(N=n,E)=(1/3)^{n-1}/6$, so conditioning multiplies the weight of length $n$ by $(2/5)^{n-1}$. Long sequences are penalized, because every extra non-six roll must also be even.`,
          "A simulation of 1.5 million sequences, keeping those where the rolls up to the first six are all even, gave a mean of $1.499$."
        ],
        result: String.raw`$\mathbb E[N\mid E]=3/2$, against 6 unconditionally. Conditioning on a property of the whole sequence is not the same as conditioning each step. Always rebuild the conditional distribution from the joint probabilities $P(N=n,E)$ before taking the mean.`
      },
      {
        tag: "Real world · e-commerce revenue",
        title: "Daily revenue as a random sum: mean and variance by conditioning",
        problem: "A store receives a random number $N$ of orders each day, Poisson with mean 20. Order values are independent with mean 35 dollars and standard deviation 20 dollars, independent of $N$. Find the mean and standard deviation of daily revenue. How much of the variance comes from the randomness in the order count?",
        steps: [
          String.raw`Let $R=\sum_{i=1}^NX_i$. Condition on $N=n$: $\mathbb E[R\mid N]=N\mu$ and $\operatorname{Var}(R\mid N)=N\sigma^2$, with $\mu=35$ and $\sigma=20$.`,
          String.raw`Law of total expectation: $\mathbb E[R]=\mathbb E[N\mu]=\mu\,\mathbb E[N]=35\times20=700$ dollars.`,
          String.raw`Law of total variance: $\operatorname{Var}(R)=\mathbb E[\operatorname{Var}(R\mid N)]+\operatorname{Var}(\mathbb E[R\mid N])$. This gives $$\operatorname{Var}(R)=\sigma^2\,\mathbb E[N]+\mu^2\operatorname{Var}(N).$$`,
          String.raw`For a Poisson count $\operatorname{Var}(N)=\mathbb E[N]=20$, so $\operatorname{Var}(R)=400\times20+1225\times20=8000+24{,}500=32{,}500$ and the standard deviation is $\sqrt{32{,}500}\approx180.3$ dollars.`,
          String.raw`The two terms separate the sources of risk: $8000$ from variation in order sizes given a fixed count, and $24{,}500$ (75%) from the number of orders varying from day to day. With a fixed count of 20 orders the standard deviation would be only           $\sqrt{8000}\approx89.4$.`,
          String.raw`Planning value of forecasting: if better demand forecasts halve $\operatorname{Var}(N)$ to 10, then $\operatorname{Var}(R)=8000+12{,}250=20{,}250$ and the standard deviation falls from 180 to about 142 dollars, while order-size noise alone would still give 89.`
        ],
        result: String.raw`Daily revenue has mean 700 dollars and standard deviation about 180 dollars, with three quarters of the variance coming from the uncertainty in order count. For planning, improving demand forecasts (reducing $\operatorname{Var}(N)$) matters more than shrinking variation in basket size. The same formula applies to insurance aggregate claims, call-center workloads and total token counts.`
      }
    ],
    takeaway: "The distribution of groups must match the population you are averaging over; an unweighted mean of subgroup means usually answers a different question.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Roll a die, then flip that many coins",
        question: String.raw`Roll a fair die to get $N$, then flip $N$ fair coins and let $H$ be the number of heads. Find $\mathbb E[H]$ and $\operatorname{Var}(H)$ using conditioning.`,
        hint: "Given N = n, H is Binomial(n, 1/2). Use the laws of total expectation and total variance with N = n.",
        answer: [
          String.raw`Given $N=n$, $H\sim\text{Bin}(n,\tfrac12)$, so $\mathbb E[H\mid N]=N/2$ and $\operatorname{Var}(H\mid N)=N/4$.`,
          String.raw`$\mathbb E[H]=\mathbb E[N]/2=3.5/2=1.75$.`,
          String.raw`$\operatorname{Var}(H)=\mathbb E[N/4]+\operatorname{Var}(N/2)=\dfrac{3.5}{4}+\dfrac14\cdot\dfrac{35}{12}=0.875+0.729\approx1.604$.`,
          String.raw`Extra check on the full distribution: $P(H=0)=\tfrac16\sum_{n=1}^6 2^{-n}=\tfrac{63}{384}\approx0.164$, which is larger than for any fixed 3 or 4 coins ($0.125$ and $0.0625$) because small rolls of the die make "no heads" likely.`,
          "A simulation of one million trials gave mean 1.750 and variance 1.603. A frequent mistake is to use only the within-group variance E[N]/4 = 0.875 and forget the extra variance from the number of coins being random."
        ]
      },
      {
        tag: "Real world · customer lifetime value",
        title: "How much of the variance in customer value does a segmentation explain?",
        question: "Customers fall into three segments with shares 70%, 20% and 10%. Lifetime value (LTV) in dollars has mean 20, 80 and 300 and standard deviation 10, 40 and 150 within each segment. Find the overall mean and variance of LTV, and the fraction of variance explained by knowing the segment. Interpret it as an $R^2$.",
        hint: "Apply the law of total variance with the segment as the conditioning variable. The explained part is the variance of the segment means.",
        answer: [
          "Overall mean: $0.7(20)+0.2(80)+0.1(300)=14+16+30=60$ dollars.",
          String.raw`Within-segment part: $\mathbb E[\operatorname{Var}(\text{LTV}\mid G)]=0.7(100)+0.2(1600)+0.1(22{,}500)=70+320+2250=2640$.`,
          String.raw`Between-segment part: $\operatorname{Var}(\mathbb E[\text{LTV}\mid G])=0.7(400)+0.2(6400)+0.1(90{,}000)-60^2=10{,}560-3600=6960$.`,
          String.raw`Total variance $=2640+6960=9600$, a standard deviation of about $98$ dollars. Knowing the segment explains $6960/9600=72.5\%$ of it.`,
          "This ratio is the R-squared of the best predictor based on the segment, namely the conditional mean E[LTV | segment]. Conditional expectation is the best squared-error predictor of a variable from the available information, which is the reason regression models aim to estimate it."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Expected rolls to get two sixes in a row",
        question: "A fair die is rolled until two consecutive sixes appear. What is the expected number of rolls? Use first-step conditioning, then extend the result to $k$ consecutive sixes and compare with the answer 6 for a single six.",
        hint: "Track the state: no progress, or one six just rolled. Write two linear equations by conditioning on the next roll.",
        answer: [
          "Let $E_0$ be the expected remaining rolls with no progress and $E_1$ the expected remaining rolls after one six in a row.",
          String.raw`From state 0: $E_0=1+\tfrac56E_0+\tfrac16E_1$. From state 1: a six finishes, and anything else resets, so $E_1=1+\tfrac56E_0$.`,
          String.raw`Substitute: $E_0=1+\tfrac56E_0+\tfrac16\left(1+\tfrac56E_0\right)=\tfrac76+\left(\tfrac56+\tfrac5{36}\right)E_0=\tfrac76+\tfrac{35}{36}E_0$. Then $\tfrac1{36}E_0=\tfrac76$, so $E_0=42$.`,
          String.raw`In general the expected wait for $k$ sixes in a row is $6+6^2+\cdots+6^k$: 6 for one, 42 for two and 258 for three. A simulation of 200,000 trials gave a mean of $41.8$ for two sixes.`,
          "The wait is far above the naive 36 (the reciprocal of the probability 1/36 of two sixes in a given pair of rolls), because a failure can reset the progress and the overlapping windows do not give independent chances."
        ]
      }
    ]
  },
  "c:joint-marginal-and-conditional-distributions": {
    intro: "A joint distribution describes variables together. A marginal describes one variable alone, found by summing or integrating away the other. A conditional distribution fixes the other value and divides by its marginal probability or density so the remaining distribution is normalized.",
    formula: String.raw`p_X(x)=\sum_y p_{X,Y}(x,y),\qquad p_{Y\mid X}(y\mid x)=p_{X,Y}(x,y)/p_X(x)\quad(p_X(x)>0)`,
    visual: {kind:"flow",steps:["Start with joint order counts","Sum express row: 6 + 24 = 30","Normalize late cell: 6/30"],caption:"Dividing a joint cell by its row total yields a conditional probability."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Read a signal from a joint table: marginals, conditionals and the reversed conditional",
        problem: String.raw`A desk logs, for every 1-second bar, an order-book imbalance signal $S$ (buy-heavy, neutral, sell-heavy) and the next mid-price move $M$ (up or down). Joint frequencies: buy-heavy/up 0.24, buy-heavy/down 0.11, neutral/up 0.16, neutral/down 0.15, sell-heavy/up 0.09, sell-heavy/down 0.25. Find $P(\text{up})$, $P(\text{up}\mid\text{buy-heavy})$ and $P(\text{buy-heavy}\mid\text{up})$, and decide whether $S$ and $M$ are independent.`,
        steps: [
          "Check the table is a valid joint distribution: $0.24+0.11+0.16+0.15+0.09+0.25=1.00$. Every later number is a sum or a ratio of these cells.",
          String.raw`Marginals come from adding over the variable you do not care about. Row sums give $P(S)=(0.35,\,0.31,\,0.34)$ for (buy-heavy, neutral, sell-heavy). Column sums give $P(\text{up})=0.24+0.16+0.09=0.49$ and $P(\text{down})=0.51$.`,
          String.raw`A conditional keeps one row and renormalizes it by that row's marginal: $$P(\text{up}\mid S)=\frac{P(\text{up},S)}{P(S)}:\quad \frac{0.24}{0.35}\approx0.686,\ \ \frac{0.16}{0.31}\approx0.516,\ \ \frac{0.09}{0.34}\approx0.265.$$`,
          String.raw`Sanity check with the law of total probability: $0.35(0.686)+0.31(0.516)+0.34(0.265)=0.24+0.16+0.09=0.49$, which reproduces the marginal $P(\text{up})$. The marginal is the weighted average of the conditionals.`,
          String.raw`The reversed conditional uses a different denominator: $P(\text{buy-heavy}\mid\text{up})=0.24/0.49\approx0.490$, not 0.686. The two answer different questions: "given a buy-heavy book, how often does price rise" versus "given a rise, how often was the book buy-heavy".`,
          String.raw`Independence would require every cell to equal the product of its marginals. For the first cell, $P(S=\text{buy-heavy})P(\text{up})=0.35\times0.49=0.1715\neq0.24$, so the variables are dependent. If a rise or fall is worth $\pm1$ tick, the expected move after a buy-heavy book is $0.686-0.314\approx+0.371$ ticks.`
        ],
        result: String.raw`$P(\text{up})=0.49$, $P(\text{up}\mid\text{buy-heavy})\approx0.686$, $P(\text{buy-heavy}\mid\text{up})\approx0.490$, and the signal is not independent of the move. A buy-heavy book has an expected edge of about 0.37 ticks before costs, while a sell-heavy book predicts the opposite sign ($P(\text{up}\mid\text{sell-heavy})\approx0.265$). The signal is tradable only if that edge survives spread and fees.`
      },
      {
        tag: "Real world · A/B testing",
        title: "Simpson's paradox in a checkout experiment",
        problem: "A product team compares checkout A and checkout B. Variant A: desktop 900 visits with 108 conversions, mobile 100 visits with 5. Variant B: desktop 100 visits with 14 conversions, mobile 900 visits with 63. The dashboard shows A converting at 11.3% and B at 7.7%, and a manager wants to ship A. What do you tell them?",
        steps: [
          String.raw`Overall rates: $113/1000=11.3\%$ for A and $77/1000=7.7\%$ for B. These are marginal rates over device, so they hide the device mix.`,
          String.raw`Conditional rates by device: desktop A $108/900=12\%$ versus B $14/100=14\%$. Mobile A $5/100=5\%$ versus B $63/900=7\%$. B wins in both segments.`,
          String.raw`Reconcile with the mixture identity $$P(\text{conv}\mid V)=\sum_{d}P(\text{conv}\mid V,d)\,P(d\mid V).$$ Variant A's traffic is 90% desktop (the high-converting device) and B's is 90% mobile, so A's overall rate is $0.9(12\%)+0.1(5\%)=11.3\%$ and B's is $0.1(14\%)+0.9(7\%)=7.7\%$.`,
          String.raw`The root cause is that $P(d\mid V)$ differs between arms. In a properly randomized test the device mix is the same in both arms, so the marginal comparison would be fair. A 90/10 versus 10/90 split signals a broken assignment (for example a routing bug or an app release that only reaches one arm).`,
          String.raw`Compare on a common population by fixing the device weights. With a 50/50 mix, A scores $(12+5)/2=8.5\%$ and B scores $(14+7)/2=10.5\%$, a gain of 2.0 percentage points for B.`
        ],
        result: "Do not ship A. Within each device B converts better (14% vs 12% and 7% vs 5%), and the dashboard reversal comes entirely from unequal device mix. Fix the randomization, rerun, and report stratified or standardized rates. Any chart that compares marginal rates needs the segment mix checked first."
      }
    ],
    takeaway: "A marginal adds over the other variable; a conditional normalizes a single row or column. The formulas for densities replace the sum with an integral.",
    practice: [
      {
        tag: "Interview · data science",
        title: "A density that looks independent at one slice but is not",
        question: String.raw`The joint density of $(X,Y)$ is $f(x,y)=x+y$ on the unit square. Find the marginal of $X$, the conditional density of $Y$ given $X=1/2$, and $P(Y>1/2\mid X=1/2)$. A colleague notices this equals the unconditional $P(Y>1/2)$ and concludes the variables are independent. Is that right?`,
        hint: "Integrate out $y$ for the marginal, divide, then repeat the conditional probability at a different value of $x$.",
        answer: [
          String.raw`Marginal: $f_X(x)=\int_0^1(x+y)\,dy=x+\tfrac12$ for $0<x<1$. Check: $\int_0^1(x+\tfrac12)dx=1$.`,
          String.raw`Conditional: $f_{Y\mid X}(y\mid x)=\dfrac{x+y}{x+1/2}$. At $x=1/2$ this is $y+\tfrac12$ on $(0,1)$.`,
          String.raw`$P(Y>\tfrac12\mid X=\tfrac12)=\int_{1/2}^{1}(y+\tfrac12)\,dy=\left[\tfrac{y^2}{2}+\tfrac y2\right]_{1/2}^{1}=1-\tfrac38=0.625$.`,
          String.raw`The marginal of $Y$ is also $y+\tfrac12$ by symmetry, so $P(Y>\tfrac12)=0.625$ as well. The match is a coincidence of the slice $x=1/2$.`,
          String.raw`Test another slice. At $x=1$, $f_{Y\mid X}(y\mid1)=(1+y)/1.5$ and $P(Y>\tfrac12\mid X=1)=\dfrac{0.5+0.375}{1.5}\approx0.583\neq0.625$. Independence requires equality at every $x$.`,
          String.raw`A direct check also fails: $f_Xf_Y=(x+\tfrac12)(y+\tfrac12)=xy+\tfrac{x+y}2+\tfrac14\neq x+y$. The variables are dependent, and a single matching conditional proves nothing.`
        ]
      },
      {
        tag: "Real world · fraud detection",
        title: "Why a 90% detector produces mostly false alerts",
        question: "A payments platform processes 1,000,000 transactions a day, 0.2% of which are fraudulent. The model flags 90% of fraud and also 1% of legitimate transactions. (a) Build the joint counts. (b) What fraction of flagged transactions is fraud? (c) Holding recall at 90%, what false-positive rate would make half of the alerts real fraud?",
        hint: "Fill a 2 by 2 count table. The question in (b) conditions on the flag, not on the class.",
        answer: [
          String.raw`Class totals: fraud $=0.002\times1{,}000{,}000=2{,}000$ and legitimate $=998{,}000$.`,
          String.raw`Joint counts: flagged fraud $=0.9\times2{,}000=1{,}800$ and missed fraud $=200$. Flagged legitimate $=0.01\times998{,}000=9{,}980$ and cleared legitimate $=988{,}020$.`,
          String.raw`The flag marginal is $1{,}800+9{,}980=11{,}780$ alerts. Precision is $P(\text{fraud}\mid\text{flag})=1{,}800/11{,}780\approx0.153$, so about 85% of alerts are false.`,
          String.raw`The trap is reading "90% accurate on fraud" as $P(\text{fraud}\mid\text{flag})=0.9$. That is $P(\text{flag}\mid\text{fraud})$, which has a different denominator. The base rate of 0.2% drives the gap.`,
          String.raw`For 50% precision with 1,800 true alerts, false alerts must also be 1,800, so the false-positive rate is $1{,}800/998{,}000\approx0.18\%$, about 5.5 times lower than today. Alternatively a second-stage model that cuts false alerts by that factor gives the same precision.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Conditioning on the maximum of two uniforms",
        question: String.raw`Let $X,Y$ be independent uniform on $(0,1)$, with $M=\min(X,Y)$ and $N=\max(X,Y)$. Find the joint density of $(M,N)$, the conditional distribution of $M$ given $N=n$, and $E[M]$ using it. Then explain why conditioning on $N=n$ is different from conditioning on $X=n$.`,
        hint: "Two points $(x,y)$ map to each $(m,n)$ with $m<n$. Then integrate out $m$ to get the marginal of $N$.",
        answer: [
          String.raw`The map $(x,y)\mapsto(\min,\max)$ is two-to-one on $\{m<n\}$ (either variable could be the minimum) with unit Jacobian. So $f_{M,N}(m,n)=1+1=2$ on $0<m<n<1$. The total mass is $2\times\tfrac12=1$, a useful check against forgetting the factor of 2.`,
          String.raw`Marginal of the maximum: $f_N(n)=\int_0^n2\,dm=2n$, which matches $P(N\le n)=n^2$.`,
          String.raw`Conditional: $f_{M\mid N}(m\mid n)=2/(2n)=1/n$ on $(0,n)$. Given that the larger value is $n$, the smaller one is uniform below it. Hence $E[M\mid N]=N/2$ and $P(M<N/2\mid N)=1/2$.`,
          String.raw`Tower rule: $E[M]=E[N]/2=\tfrac12\int_0^1 n\cdot2n\,dn=\tfrac12\cdot\tfrac23=\tfrac13$. A simulation of $10^6$ pairs gives 0.3333.`,
          String.raw`Conditioning on $X=n$ is a different event. Independence gives $Y\mid X=n\sim U(0,1)$, which is not restricted below $n$. Conditioning on the max brings in the information that both variables are at most $n$, and that is why the other variable is squeezed into $(0,n)$.`
        ]
      }
    ]
  },
  "c:covariance-and-correlation": {
    intro: "Covariance averages the product of two variables’ deviations from their means. It is positive when deviations tend to share a sign and negative when they tend to oppose one another. Correlation divides by both standard deviations, yielding a unitless measure of linear association between −1 and 1.",
    formula: String.raw`\operatorname{Cov}(X,Y)=\mathbb E[(X-\mu_X)(Y-\mu_Y)],\qquad \rho_{X,Y}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\quad(\sigma_X,\sigma_Y>0)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Two-asset portfolio variance and the minimum-variance weight",
        problem: "Asset A has annual volatility 20% and asset B has 30%, with correlation 0.3. A portfolio holds 60% in A and 40% in B. Find its volatility, compare it with the case of correlation 1 and correlation 0, and find the weight in A that minimizes the variance.",
        steps: [
          String.raw`Convert correlation to covariance: $\operatorname{Cov}=\rho\sigma_A\sigma_B=0.3\times0.2\times0.3=0.018$.`,
          String.raw`Variance of a weighted sum: $$\operatorname{Var}(wA+(1-w)B)=w^2\sigma_A^2+(1-w)^2\sigma_B^2+2w(1-w)\operatorname{Cov}.$$ With $w=0.6$: $0.36(0.04)+0.16(0.09)+2(0.24)(0.018)=0.0144+0.0144+0.00864=0.03744$, so volatility is $\sqrt{0.03744}\approx19.35\%$.`,
          String.raw`The weighted average of volatilities is $0.6(20)+0.4(30)=24\%$. That equals the portfolio volatility only at $\rho=1$. At $\rho=0$ the cross term vanishes and the volatility drops to $\sqrt{0.0288}\approx16.97\%$. The correlation controls the diversification benefit.`,
          String.raw`Minimize over $w$: setting the derivative to zero gives $2w\sigma_A^2-2(1-w)\sigma_B^2+2(1-2w)\operatorname{Cov}=0$, so $$w^*=\frac{\sigma_B^2-\operatorname{Cov}}{\sigma_A^2+\sigma_B^2-2\operatorname{Cov}}=\frac{0.09-0.018}{0.04+0.09-0.036}=\frac{0.072}{0.094}\approx0.766.$$`,
          String.raw`At $w^*$ the variance is $\approx0.03485$, a volatility of $18.67\%$, lower than either asset alone (20% and 30%) and lower than the 60/40 mix. The formula stays in $[0,1]$ only when $\rho<\sigma_A/\sigma_B=0.667$. For higher correlation the minimum-variance portfolio is all A, or A with a short B position if shorting is allowed.`
        ],
        result: "The 60/40 portfolio has volatility about 19.35%, versus 24% with no diversification. Shifting to about 76.6% in A reaches the minimum volatility of about 18.67%. Covariance, not just the individual volatilities, drives portfolio risk, so correlation estimates deserve as much scrutiny as volatility estimates."
      },
      {
        tag: "Real world · A/B testing",
        title: "Variance reduction with a pre-experiment covariate",
        problem: String.raw`Revenue per user $Y$ in a test has a standard deviation of 10 USD. Each user's pre-experiment spend $X$ has a standard deviation of 8 USD and correlation 0.7 with $Y$. A data scientist proposes the adjusted metric $Y'=Y-\theta(X-\bar X)$. Choose $\theta$, find the new variance, and state what it does to the required sample size.`,
        steps: [
          String.raw`Expand the variance: $\operatorname{Var}(Y-\theta X)=\sigma_Y^2-2\theta\operatorname{Cov}(X,Y)+\theta^2\sigma_X^2$. The covariance is $\rho\sigma_X\sigma_Y=0.7\times8\times10=56$.`,
          String.raw`This is a convex quadratic in $\theta$. Setting the derivative to zero gives $\theta^*=\operatorname{Cov}(X,Y)/\sigma_X^2=56/64=0.875$, which is the regression slope of $Y$ on $X$.`,
          String.raw`Substitute back: $\operatorname{Var}(Y')=\sigma_Y^2-\operatorname{Cov}^2/\sigma_X^2=\sigma_Y^2(1-\rho^2)=100(1-0.49)=51$, a standard deviation of $7.14$ USD instead of 10 USD.`,
          "The adjustment is unbiased for the treatment effect because $X$ was measured before assignment, so it has the same distribution in both arms. The subtracted term has mean zero and cannot shift the difference in group means.",
          String.raw`Required sample size scales with variance, so $51/100=0.51$ means about 49% fewer users for the same power. With $\rho=0.3$ the reduction would be only $1-0.09=9\%$, which shows why the covariate has to be strongly predictive.`
        ],
        result: String.raw`Use $\theta\approx0.875$. The variance drops from 100 to 51, so the test needs roughly half the users or runs about half as long. The gain is $\rho^2$, so a covariate with correlation 0.7 explains 49% of the variance. Only pre-treatment covariates are safe: a post-treatment variable can absorb part of the real effect.`
      }
    ],
    takeaway: "A correlation of zero means no linear association, not no relationship. Correlation is undefined for a constant variable.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Sum, difference and when they decorrelate",
        question: String.raw`$X$ and $Y$ have standard deviations 3 and 4 and correlation $-0.5$. Find $\operatorname{Var}(X+Y)$, $\operatorname{Var}(X-Y)$ and the correlation between $U=X+Y$ and $V=X-Y$. Under what condition is that correlation exactly zero?`,
        hint: String.raw`Convert to covariance first, then use bilinearity: $\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}X-\operatorname{Var}Y$.`,
        answer: [
          String.raw`$\operatorname{Cov}(X,Y)=\rho\sigma_X\sigma_Y=-0.5\times12=-6$.`,
          String.raw`$\operatorname{Var}(X+Y)=9+16+2(-6)=13$ and $\operatorname{Var}(X-Y)=9+16-2(-6)=37$. Negative correlation makes the sum less variable and the difference more variable.`,
          String.raw`By bilinearity, $\operatorname{Cov}(U,V)=\operatorname{Var}X-\operatorname{Cov}(X,Y)+\operatorname{Cov}(Y,X)-\operatorname{Var}Y=9-16=-7$. The cross terms cancel.`,
          String.raw`The correlation is $-7/\sqrt{13\times37}=-7/\sqrt{481}\approx-0.319$.`,
          String.raw`The correlation vanishes exactly when $\operatorname{Var}X=\operatorname{Var}Y$, whatever the correlation between $X$ and $Y$. This is why a sum and a difference of equal-variance returns behave as separate "level" and "spread" factors. If $X,Y$ are also jointly normal, zero correlation upgrades to independence, which makes the "level" and "spread" factors statistically independent as well as uncorrelated.`
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "An impossible correlation matrix",
        question: String.raw`A risk analyst assembles a correlation matrix by hand from three desks: $\rho_{AB}=0.9$, $\rho_{BC}=0.9$ and $\rho_{AC}=0.5$. Show that no joint distribution has these correlations. What range of $\rho_{AC}$ is allowed, and what happens if the matrix goes into a Cholesky factorization?`,
        hint: String.raw`A correlation matrix must be positive semidefinite. Compute its determinant, or use the three-variable constraint on $\rho_{AC}$.`,
        answer: [
          String.raw`Write $R=\begin{pmatrix}1&0.9&0.5\\0.9&1&0.9\\0.5&0.9&1\end{pmatrix}$. Its determinant is $1+2(0.9)(0.9)(0.5)-0.81-0.81-0.25=-0.06<0$.`,
          String.raw`A negative determinant with positive diagonal means a negative eigenvalue. The eigenvalues are about $-0.047,\ 0.50,\ 2.55$ (they sum to the trace 3). A negative eigenvalue gives a portfolio with negative variance, so no random vector has this matrix.`,
          String.raw`General constraint: $\rho_{AC}\in\big[\rho_{AB}\rho_{BC}-\sqrt{(1-\rho_{AB}^2)(1-\rho_{BC}^2)},\ \rho_{AB}\rho_{BC}+\sqrt{(1-\rho_{AB}^2)(1-\rho_{BC}^2)}\big]=0.81\pm0.19=[0.62,\,1]$. The value 0.5 lies outside it.`,
          "The trap is thinking correlation is simply non-transitive and so any value is allowed. It is only weakly transitive: two strongly correlated pairs force the third pair to be strongly correlated.",
          "A Cholesky routine will raise a \"not positive definite\" error, or, worse, a silent repair will clip the eigenvalue and distort every risk figure. In production, project to the nearest valid correlation matrix (an eigenvalue clip followed by renormalizing the diagonal, or Higham's algorithm) and log how far the matrix moved."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Correlation of a variable with its own square",
        question: String.raw`Let $X\sim\mathcal N(\mu,1)$. Compute $\operatorname{Corr}(X,X^2)$ as a function of $\mu$. Evaluate it at $\mu=0,1,2$, and explain what the result says about reading a correlation of zero.`,
        hint: String.raw`Use the normal moments $E[X^3]=\mu^3+3\mu$ and $E[X^4]=\mu^4+6\mu^2+3$.`,
        answer: [
          String.raw`$\operatorname{Cov}(X,X^2)=E[X^3]-E[X]E[X^2]=(\mu^3+3\mu)-\mu(\mu^2+1)=2\mu$.`,
          String.raw`$\operatorname{Var}(X^2)=E[X^4]-(E[X^2])^2=(\mu^4+6\mu^2+3)-(\mu^2+1)^2=4\mu^2+2$. Also $\operatorname{Var}(X)=1$.`,
          String.raw`Therefore $$\rho=\frac{2\mu}{\sqrt{4\mu^2+2}}=\frac{\sqrt2\,\mu}{\sqrt{1+2\mu^2}}.$$ At $\mu=0$ it is 0, at $\mu=1$ it is $2/\sqrt6\approx0.816$, and at $\mu=2$ it is $\approx0.943$ (a simulation of $4\times10^6$ draws reproduces 0.8165 and 0.9428).`,
          String.raw`At $\mu=0$, $X^2$ is a deterministic function of $X$, yet the correlation is zero because the relation is symmetric and has no linear trend. Shift the mean to 2 and the same functional relation becomes 94% correlated, since over the region of mass $x\mapsto x^2$ looks nearly linear.`,
          "Lesson: Pearson correlation measures linear association over the data distribution, so it changes with location and range. Zero correlation does not mean independence, and a high correlation does not mean the relationship is linear in the whole domain. For monotone but nonlinear relations a rank measure (Spearman) is more suitable, and for arbitrary dependence use mutual information or a distance correlation."
        ]
      }
    ]
  },
  "c:the-covariance-matrix-and-its-geometry": {
    intro: "A covariance matrix stores each feature’s variance on the diagonal and pairwise covariances off the diagonal. Projecting centered observations onto a unit direction v gives variance equal to the quadratic form in v. Eigenvectors are the main spread directions, and their eigenvalues are the variances along those directions.",
    formula: String.raw`\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top],\qquad \operatorname{Var}(v^\top X)=v^\top\Sigma v\ge0,\qquad \Sigma v=\lambda v`,
    visual: {kind:"plot",x:"Centered feature 1",y:"Centered feature 2",series:[{label:"Unit Mahalanobis-distance contour",points:[[1.2247,1.2247],[1.366,0.366],[0.5,-0.5],[-0.366,-1.366],[-1.2247,-1.2247],[-1.366,-0.366],[-0.5,0.5],[0.366,1.366],[1.2247,1.2247]]}],caption:"This covariance contour extends √3 units along the rising diagonal and 1 unit along the falling diagonal, measured from the center."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Principal components of a two-asset covariance matrix",
        problem: String.raw`Two stocks have annual variances 0.04 and 0.09 and covariance 0.03 (volatilities 20% and 30%, correlation 0.5). Find the principal directions and their variances, the share of total variance on the first, and the variance of the unit direction $(1,1)/\sqrt2$. Which direction is the least risky unit-norm portfolio?`,
        steps: [
          String.raw`Write $\Sigma=\begin{pmatrix}0.04&0.03\\0.03&0.09\end{pmatrix}$. The trace is 0.13 and the determinant is $0.04\times0.09-0.03^2=0.0027$.`,
          String.raw`Eigenvalues solve $\lambda^2-0.13\lambda+0.0027=0$: $$\lambda=\frac{0.13\pm\sqrt{0.0169-0.0108}}{2}=\frac{0.13\pm0.0781}{2}\ \Rightarrow\ \lambda_1\approx0.1041,\ \lambda_2\approx0.0260.$$ Their sum is 0.13, matching the trace.`,
          String.raw`For $\lambda_1$, solve $(\Sigma-\lambda_1I)v=0$: $(0.04-0.1041)v_1+0.03v_2=0$, so $v_2\approx2.135\,v_1$. Normalizing gives $v_1\approx(0.424,\,0.906)$. Both loadings are positive and weighted toward the more volatile stock. The second eigenvector is $(-0.906,\,0.424)$.`,
          String.raw`The first component carries $0.1041/0.13\approx80\%$ of total variance. A unit-norm portfolio $v$ has variance $v^\top\Sigma v$, which always lies between $\lambda_2$ and $\lambda_1$. For $(1,1)/\sqrt2$: $(0.04+0.09+2\times0.03)/2=0.095$, inside the interval $[0.0260,\,0.1041]$.`,
          "The minimum-variance unit direction is the second eigenvector, a spread trade that is long B and short A with variance 0.0260 (volatility 16.1%). It beats any long-only blend of the two stocks under the same norm."
        ],
        result: "Variances along the principal axes are 0.1041 (volatility 32.3%) and 0.0260 (16.1%). The first axis, roughly \"the market tilted toward B\", explains 80% of the risk. Eigenvalues give the extreme variances of any unit-norm direction, and the eigenvectors tell you which portfolio attains them."
      },
      {
        tag: "Real world · ML engineering",
        title: "How correlated features slow gradient descent",
        problem: String.raw`A linear model is trained with squared loss on two standardized features whose correlation is 0.99. The loss Hessian equals the feature covariance matrix $\begin{pmatrix}1&0.99\\0.99&1\end{pmatrix}$. How many full-batch gradient descent steps are needed to shrink the parameter error by a factor of 1000, and what changes if the features are whitened?`,
        steps: [
          String.raw`The eigenvectors are $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ with eigenvalues $1+0.99=1.99$ and $1-0.99=0.01$. The loss is steep along the sum direction and almost flat along the difference direction.`,
          String.raw`The condition number is $\kappa=\lambda_{\max}/\lambda_{\min}=1.99/0.01=199$. Gradient descent with step $\eta$ multiplies the error along an eigenvector by $1-\eta\lambda$.`,
          String.raw`The best fixed step is $\eta=2/(\lambda_{\max}+\lambda_{\min})=1$. The two error factors are $|1-1.99|=0.99$ and $|1-0.01|=0.99$, so each step contracts the worst direction by $(\kappa-1)/(\kappa+1)=198/200=0.99$.`,
          String.raw`Shrinking by 1000 requires $0.99^t\le10^{-3}$, so $t\ge\ln(10^{3})/(-\ln0.99)\approx6.908/0.01005\approx687$ steps. The flat direction (the difference of the two features) dominates the cost.`,
          String.raw`Whitening multiplies the features by $\Sigma^{-1/2}$, making the new Hessian the identity, $\kappa=1$. With $\eta=1$ the error vanishes in one step. Preconditioning methods (Adam-style scaling, natural gradient, second-order steps) approximate this.`,
          String.raw`The same geometry hurts inference: the variance inflation factor $1/(1-\rho^2)=50.3$ inflates the variance of each individual coefficient 50 times, although the combined prediction along $(1,1)$ stays well estimated.`
        ],
        result: "Roughly 687 steps instead of 1, because the condition number is 199. This is the practical reason for standardizing and decorrelating inputs, and for using adaptive or second-order optimizers. A near-zero eigenvalue means a direction the data barely constrains, which also makes coefficients unstable."
      }
    ],
    takeaway: "An exactly zero eigenvalue means there is no variation along that direction; the matrix is then singular.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Validate a covariance matrix and bound its top eigenvalue",
        question: String.raw`Let $\Sigma=\begin{pmatrix}4&2&0\\2&3&1\\0&1&2\end{pmatrix}$. (a) Is it a valid, positive definite covariance matrix? Use leading principal minors. (b) What is the variance of the unit direction $(1,1,1)/\sqrt3$? (c) What does (b) imply about the largest eigenvalue?`,
        hint: String.raw`Positive definite means all leading principal minors are positive. For (c), recall the Rayleigh quotient $v^\top\Sigma v\le\lambda_{\max}$ for unit $v$.`,
        answer: [
          String.raw`Leading minors: $4>0$, then $4\cdot3-2\cdot2=8>0$, then $\det\Sigma=4(6-1)-2(4-0)+0=12>0$. All are positive, so $\Sigma$ is symmetric positive definite and valid.`,
          String.raw`The variance of a unit direction is the quadratic form $v^\top\Sigma v=\tfrac13\mathbf 1^\top\Sigma\mathbf 1$. Summing all nine entries gives $4+2+0+2+3+1+0+1+2=15$, so the variance is $15/3=5$.`,
          String.raw`The Rayleigh quotient of any unit vector is at most the largest eigenvalue, so $\lambda_{\max}\ge5$. The trace gives an upper bound: $\lambda_{\max}\le\operatorname{tr}\Sigma=9$.`,
          String.raw`Direct computation gives eigenvalues $0.855,\ 2.476,\ 5.669$. They add up to the trace 9 and multiply to the determinant 12, and $\lambda_{\max}=5.669\ge5$ as predicted.`,
          "The trap is to check only the diagonal or only that the matrix is symmetric. A symmetric matrix with positive diagonal and positive determinant can still be indefinite (for example when two minors are negative), so all leading minors, or all eigenvalues, must be checked."
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "Equicorrelated stocks and the diversification floor",
        question: "A basket holds 100 stocks, each with volatility 20% and every pair has correlation 0.3. Find the eigenvalues of the covariance matrix, the volatility of the equal-weighted portfolio, and the volatility floor as the number of stocks grows without limit. What share of total variance sits on the top eigenvector?",
        hint: String.raw`$\Sigma=\sigma^2[(1-\rho)I+\rho\mathbf 1\mathbf 1^\top]$. The all-ones vector is an eigenvector.`,
        answer: [
          String.raw`For $\Sigma=\sigma^2[(1-\rho)I+\rho\mathbf 1\mathbf 1^\top]$, the eigenvector $\mathbf 1$ has eigenvalue $\sigma^2(1+(n-1)\rho)=0.04\times30.7=1.228$. Every vector orthogonal to $\mathbf 1$ has eigenvalue $\sigma^2(1-\rho)=0.028$, with multiplicity 99.`,
          String.raw`The equal-weighted portfolio $w=\mathbf 1/n$ has variance $\tfrac1{n^2}\mathbf 1^\top\Sigma\mathbf 1=\sigma^2\frac{1+(n-1)\rho}{n}=0.04\times0.307=0.01228$, a volatility of $11.08\%$.`,
          String.raw`As $n\to\infty$ the variance tends to $\sigma^2\rho$, so the floor is $\sigma\sqrt\rho=0.2\sqrt{0.3}\approx10.95\%$. Going from 100 stocks to infinitely many removes only 0.13 percentage points of risk. The shared factor cannot be diversified.`,
          String.raw`Total variance is the trace, $100\times0.04=4$. The top eigenvector carries $1.228/4=30.7\%$ of it. The other 99 directions carry $0.028$ each, which is why a single "market" factor explains such a large share of stock returns.`,
          "Practical consequence: hedging the single top component (for example with an index future) removes about 30.7% of total variance. The residual risk is spread across 99 idiosyncratic directions, which is the part that adding more names can diversify."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Sample covariance when the dimension is not small",
        question: String.raw`You have $n=50$ return vectors in $d=100$ dimensions. (a) What is the rank of the sample covariance, and can you invert it? (b) If the truth is $\Sigma=I$ with $d=1000$ and $n=2000$, between which values do the sample eigenvalues fall, and what does that mean for a mean-variance optimizer that uses the inverse? (c) Name two standard fixes.`,
        hint: String.raw`Centered data matrices have rank at most $n-1$. For (b), use the Marchenko-Pastur edges $(1\pm\sqrt{d/n})^2$.`,
        answer: [
          String.raw`(a) The sample covariance is $\tfrac1{n-1}X_c^\top X_c$ with $X_c$ of size $50\times100$ and column sums removed, so its rank is at most $n-1=49$. A $100\times100$ matrix of rank 49 has 51 zero eigenvalues and cannot be inverted. A simulation confirms exactly 49 nonzero eigenvalues.`,
          String.raw`(b) For $d/n=0.5$, the sample eigenvalues of a true identity matrix spread over $[(1-\sqrt{0.5})^2,\ (1+\sqrt{0.5})^2]=[0.086,\ 2.914]$. A simulation gave a minimum 0.088 and a maximum 2.891. The true condition number is 1, yet the sample's is about 34.`,
          String.raw`(c) A minimizer that inverts $\hat\Sigma$ multiplies noise in the smallest sample eigen-directions by up to $1/0.086\approx11.7$. It loads heavily on directions that look low-risk only because of estimation error, so the optimized portfolio's realized risk is well above the predicted risk ("error maximization").`,
          String.raw`Fix 1: shrinkage, $\hat\Sigma_\alpha=(1-\alpha)\hat\Sigma+\alpha\,\bar\lambda I$ with $\alpha$ chosen by a formula such as Ledoit-Wolf or by cross-validated out-of-sample variance. It lifts the small eigenvalues and keeps the matrix invertible even when $n<d$.`,
          "Fix 2: impose structure, such as a low-rank factor model plus diagonal noise, or a sparse precision matrix. The trap is thinking the sample covariance is \"unbiased, hence fine\": unbiasedness holds entrywise but the spectrum is badly distorted when $d/n$ is not close to 0."
        ]
      }
    ]
  },
  "c:the-multivariate-normal-distribution": {
    intro: "A multivariate normal describes a vector whose every linear combination is normal, allowing a zero-variance combination to be constant. Its mean vector gives the center and its covariance sets the orientation and spread. For positive definite covariance the density contours have equal Mahalanobis distance, a distance that scales deviations by covariance.",
    formula: String.raw`f(x)=\frac{\exp[-\tfrac12(x-\mu)^\top\Sigma^{-1}(x-\mu)]}{(2\pi)^{d/2}|\Sigma|^{1/2}},\qquad x\in\mathbb R^d`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Probability that two correlated stocks are both up",
        problem: String.raw`Two standardized daily returns $X$ and $Y$ are bivariate normal with mean zero, unit variance and correlation $\rho=0.6$. What is $P(X>0,\,Y>0)$? Derive a closed form, then check the cases $\rho=0$, $\rho=1$ and $\rho=-1$.`,
        steps: [
          String.raw`Build $Y$ from independent pieces: $Y=\rho X+\sqrt{1-\rho^2}\,Z$ with $X,Z$ independent standard normals. This is a linear map of Gaussians, so $(X,Y)$ is jointly normal. Its variances are $1$ and $\rho^2+(1-\rho^2)=1$, and $\operatorname{Cov}(X,Y)=\rho$, so it has the required law.`,
          String.raw`The pair $(X,Z)$ has a rotation-invariant density $\tfrac1{2\pi}e^{-(x^2+z^2)/2}$. Any wedge at the origin therefore has probability (its angle)$/2\pi$.`,
          String.raw`The event $X>0$ is the half-plane with outward normal $(1,0)$. The event $Y>0$ is the half-plane with normal $(\rho,\sqrt{1-\rho^2})$, at angle $\theta=\arccos\rho$ from the first normal. Two half-planes whose normals differ by $\theta$ intersect in a wedge of angle $\pi-\theta$.`,
          String.raw`Hence $$P(X>0,Y>0)=\frac{\pi-\arccos\rho}{2\pi}=\frac14+\frac{\arcsin\rho}{2\pi}.$$ For $\rho=0.6$: $\arcsin0.6\approx0.6435$, so the probability is $0.25+0.1024\approx0.3524$.`,
          String.raw`Checks: $\rho=0$ gives $1/4$ (independent signs), $\rho=1$ gives $1/2$ (the same variable), and $\rho=-1$ gives 0 (opposite signs). A numerical bivariate-normal CDF routine returns 0.3524 as well.`
        ],
        result: String.raw`$P(\text{both up})=\tfrac14+\tfrac{\arcsin\rho}{2\pi}\approx0.352$ at $\rho=0.6$, about 41% more often than the 25% of independent stocks. The formula holds for zero-mean pairs only, and it is the reason a correlation of 0.6 produces far more joint up days (and joint down days) than most people guess.`
      },
      {
        tag: "Real world · anomaly detection",
        title: "Mahalanobis distance for correlated service metrics",
        problem: String.raw`A monitoring system tracks CPU load and request rate for a service. After subtracting their normal levels, the metrics have covariance $\Sigma=\begin{pmatrix}4&3\\3&4\end{pmatrix}$ (variances 4, correlation 0.75). Two alerts arrive with deviations $(3,3)$ and $(3,-3)$. Both are $\sqrt{18}\approx4.24$ from normal in plain Euclidean distance. At a 0.1% false-alarm rate, which one is anomalous?`,
        steps: [
          String.raw`Invert the covariance: $\det\Sigma=16-9=7$, so $\Sigma^{-1}=\tfrac17\begin{pmatrix}4&-3\\-3&4\end{pmatrix}$.`,
          String.raw`Squared Mahalanobis distance $d^2=x^\top\Sigma^{-1}x$. For $(3,3)$: $\tfrac17(4\cdot9+4\cdot9-2\cdot3\cdot9)=\tfrac{36+36-54}{7}=\tfrac{18}{7}\approx2.57$. For $(3,-3)$: $\tfrac{36+36+54}{7}=18$.`,
          String.raw`If the system is Gaussian with this covariance, $d^2\sim\chi^2_2$, whose tail is $P(d^2>t)=e^{-t/2}$. For $(3,3)$ the tail probability is $e^{-1.286}\approx0.276$, so such a reading occurs about every fourth sample. For $(3,-3)$ it is $e^{-9}\approx1.2\times10^{-4}$.`,
          String.raw`The 0.1% threshold is $t=-2\ln0.001\approx13.82$. Only $(3,-3)$ with $d^2=18$ exceeds it, so it is the single alert that should page someone.`,
          String.raw`Why the geometry differs: the eigenvalues of $\Sigma$ are 7 along $(1,1)/\sqrt2$ and 1 along $(1,-1)/\sqrt2$. The point $(3,3)$ lies $4.24$ along the high-variance axis, a $4.24/\sqrt7\approx1.60$ standard-deviation move. The point $(3,-3)$ lies $4.24$ along the low-variance axis, a 4.24 standard-deviation move.`
        ],
        result: String.raw`Alert $(3,-3)$ is anomalous ($d^2=18$, tail about $10^{-4}$), while $(3,3)$ is routine ($d^2\approx2.57$, tail 0.28). The metrics normally rise and fall together, so a divergence is much rarer than a joint spike. Euclidean thresholds cannot see this, and a per-metric z-score would also miss it, because each coordinate of both points is only 1.5 standard deviations away.`
      }
    ],
    takeaway: "Normal marginals do not prove the joint distribution is normal. A singular covariance can still describe a Gaussian vector, but it has no full-dimensional density.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Why a box of 1.96s is not a 95% region",
        question: String.raw`$Z$ is a standard Gaussian vector in $\mathbb R^{10}$. A colleague proposes the region $|Z_i|\le1.96$ for every coordinate as a "95% region". (a) What is its coverage? (b) What radius $r$ gives a ball $\|Z\|\le r$ with 95% coverage? (c) In two dimensions, what coverage does the disk of radius 1.96 have, and what radius gives 95%?`,
        hint: String.raw`Independent coordinates multiply probabilities. The squared norm of a standard Gaussian vector in $d$ dimensions follows $\chi^2_d$.`,
        answer: [
          String.raw`(a) Coordinates are independent, so coverage is $0.95^{10}\approx0.599$. A "95%" box in 10 dimensions covers only about 60% of the mass.`,
          String.raw`(b) $\|Z\|^2\sim\chi^2_{10}$, whose 95th percentile is $18.31$. So $r=\sqrt{18.31}\approx4.28$, more than twice 1.96.`,
          String.raw`The typical norm is about $\sqrt{10}\approx3.16$, because 10 independent unit-variance coordinates each contribute about 1 to the squared norm. A radius of 1.96 would exclude most draws.`,
          String.raw`(c) In two dimensions $\|Z\|^2\sim\chi^2_2$ with tail $e^{-t/2}$. The disk of radius 1.96 has coverage $1-e^{-1.96^2/2}=1-e^{-1.921}\approx0.854$. For 95% solve $e^{-r^2/2}=0.05$, giving $r^2=5.991$ and $r\approx2.448$.`,
          String.raw`General lesson: high-dimensional Gaussian mass sits in a thin shell at radius about $\sqrt d$, far from the center. Confidence regions for a vector must use the $\chi^2_d$ quantile (or Hotelling's $T^2$ when the covariance is estimated), not per-coordinate intervals. Per-coordinate intervals need a multiplicity correction.`
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "One-day 99% value at risk for a Gaussian portfolio",
        question: "A book holds 600,000 USD in stock A (daily volatility 1.5%) and 400,000 USD in stock B (daily volatility 2.5%), with correlation 0.4 and zero mean returns. Compute the one-day 99% value at risk under a multivariate normal model. How much would VaR change if the correlation were 0 or 1, and what does the model ignore?",
        hint: String.raw`P&L is a linear combination of a Gaussian vector, so it is normal with variance $w^\top\Sigma w$ in dollar units. The 99% quantile is $2.326$ standard deviations.`,
        answer: [
          String.raw`Dollar volatilities: $600{,}000\times0.015=9{,}000$ and $400{,}000\times0.025=10{,}000$ USD.`,
          String.raw`Variance: $9000^2+10000^2+2(0.4)(9000)(10000)=81\text{M}+100\text{M}+72\text{M}=253\text{M}$, so the standard deviation is $\approx15{,}906$ USD.`,
          String.raw`99% VaR $=2.3263\times15{,}906\approx37{,}000$ USD. In other words, the model says a one-day loss above 37,000 USD happens 1% of the time.`,
          String.raw`Sensitivity: at $\rho=0$, the sd is $\sqrt{181\text{M}}\approx13{,}454$ and VaR is about 31,300 USD. At $\rho=1$ the sd is exactly 19,000 and VaR is about 44,200 USD. Correlation moves VaR from about 15% below to 19% above the 0.4 case, so the correlation input matters.`,
          "The model ignores fat tails (real 99% moves are typically larger than the normal quantile, and correlations rise in a crisis), nonlinear positions such as options, intraday liquidity and parameter error. A common fix is a historical or filtered simulation, or at least a stressed correlation matrix. VaR also says nothing about how large the loss is beyond the 1% point, which is why expected shortfall is also reported."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Normal marginals, zero correlation, still not jointly normal",
        question: String.raw`Let $X\sim\mathcal N(0,1)$ and define $Y=X$ if $|X|<c$ and $Y=-X$ otherwise. (a) Show $Y\sim\mathcal N(0,1)$. (b) Show that some $c$ makes $\operatorname{Corr}(X,Y)=0$ and find it. (c) Prove $(X,Y)$ is then not jointly normal even though both marginals are normal and uncorrelated.`,
        hint: "The standard normal density is symmetric, so reflecting a symmetric piece preserves the law. Look at the distribution of $X+Y$ for part (c).",
        answer: [
          String.raw`(a) The map flips the sign of $X$ on the set $\{|X|\ge c\}$, which is symmetric about 0. Reflecting a symmetric piece of a symmetric density leaves the density unchanged, so $Y\sim\mathcal N(0,1)$.`,
          String.raw`(b) $E[XY]=E[X^2;|X|<c]-E[X^2;|X|\ge c]=2E[X^2;|X|<c]-1$, since $E[X^2]=1$. With $E[X^2;|X|<c]=(2\Phi(c)-1)-2c\phi(c)$ (integration by parts), correlation zero requires this to equal $1/2$.`,
          String.raw`The correlation is $-1$ at $c=0$ and $+1$ as $c\to\infty$, and it is continuous, so a root exists. Numerically $c\approx1.538$. A simulation of $4\times10^6$ draws gives correlation $0.0013$ and a standard deviation of $Y$ of $0.9996$.`,
          String.raw`(c) $X+Y=2X$ when $|X|<c$ and $X+Y=0$ when $|X|\ge c$. So $P(X+Y=0)=P(|X|\ge1.538)\approx0.124>0$ while $X+Y$ is not constant. A jointly normal pair has $X+Y$ normal, and a normal variable either has no atom or is a constant, so $(X,Y)$ is not jointly normal.`,
          "The variables are also clearly dependent, since $|Y|=|X|$ always. The point: the multivariate normal is defined by every linear combination being normal, and checking marginals (or correlations) is not enough. Gaussian shortcuts such as \"uncorrelated implies independent\" need joint normality as a hypothesis."
        ]
      }
    ]
  },
  "c:conditioning-and-marginalising-gaussians": {
    intro: "Marginalizing a jointly Gaussian vector retains the means and covariance entries for the variables kept. Conditioning on an observed block Y shifts the mean of X toward values predicted by Y and subtracts the variance explained by Y. The covariance block ΣXY contains cross-covariances between the two sets of variables.",
    formula: String.raw`\begin{aligned}X&\sim\mathcal N(\mu_X,\Sigma_{XX}),\\ \mathbb E[X\mid Y=y]&=\mu_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-\mu_Y),\\ \operatorname{Cov}(X\mid Y)&=\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}.\end{aligned}`,
    visual: {kind:"flow",steps:["Start: X mean 0, variance 4","Observe Y = 6","Update: X mean 2, variance 3"],caption:"A correlated Gaussian observation moves the best prediction and reduces remaining uncertainty."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Predicting one stock from another's move",
        problem: String.raw`Daily returns of stocks A and B are jointly normal with zero means, $\sigma_A=1\%$, $\sigma_B=1.5\%$ and correlation 0.6. Today A returns $-2\%$. What is the distribution of B's return given that? What is the probability B loses more than 3%, compared with the unconditional probability? What are the regression slope and $R^2$?`,
        steps: [
          String.raw`Work in percent. $\operatorname{Var}A=1$, $\operatorname{Var}B=2.25$, and $\operatorname{Cov}(A,B)=0.6\times1\times1.5=0.9$.`,
          String.raw`Conditional mean: $E[B\mid A=a]=\dfrac{\operatorname{Cov}(A,B)}{\operatorname{Var}A}\,a=0.9a$. At $a=-2$ the mean is $-1.8\%$. The slope 0.9 is also the regression coefficient, the hedge ratio.`,
          String.raw`Conditional variance: $$\operatorname{Var}(B\mid A)=\operatorname{Var}B-\frac{\operatorname{Cov}(A,B)^2}{\operatorname{Var}A}=2.25-0.81=1.44,$$ a standard deviation of $1.2\%=1.5\sqrt{1-0.6^2}$. The value does not depend on the observed $a$, because Gaussian uncertainty after conditioning is the same whatever value you observed.`,
          String.raw`$P(B<-3\mid A=-2)=\Phi\!\big(\tfrac{-3-(-1.8)}{1.2}\big)=\Phi(-1)\approx0.159$. The unconditional probability is $\Phi(-3/1.5)=\Phi(-2)\approx0.0228$, so the observation makes the tail event about seven times as likely.`,
          String.raw`$R^2=\rho^2=0.36$: the share of B's variance explained by A is $0.81/2.25=0.36$, and the conditional variance is $(1-0.36)\times2.25=1.44$, consistent with the earlier calculation. This is a useful cross-check on any conditional variance you compute by hand.`
        ],
        result: String.raw`Given $A=-2\%$, B is $\mathcal N(-1.8\%,\,1.2\%^2)$. The chance of a B loss beyond 3% rises from 2.3% to 15.9%. Conditioning shifts the mean in proportion to the surprise in A and shrinks the variance by the explained fraction. A single-name hedge with ratio 0.9 removes 36% of B's variance, and the other 64% remains.`
      },
      {
        tag: "Real world · Gaussian process regression",
        title: "Posterior of a Gaussian process from two noisy readings",
        problem: String.raw`A smooth sensor drift is modeled by a Gaussian process with prior mean 0 and kernel $k(x,x')=\exp(-(x-x')^2/2)$. Readings are $y=1$ at $x=0$ and $y=0.2$ at $x=1$, each with noise variance 0.1. What is the posterior mean and standard deviation of the drift at $x_*=0.5$?`,
        steps: [
          String.raw`The readings $y$ and the unknown $f_*=f(0.5)$ are jointly Gaussian. Conditioning uses the blocks $K_y=K+0.1I=\begin{pmatrix}1.1&0.6065\\0.6065&1.1\end{pmatrix}$ (since $e^{-0.5}\approx0.6065$) and $k_*=(e^{-0.125},e^{-0.125})\approx(0.8825,\,0.8825)$.`,
          String.raw`Solve $K_y\alpha=y$ rather than inverting. The determinant is $1.21-0.3679=0.8421$, and $\alpha=\tfrac1{0.8421}\begin{pmatrix}1.1&-0.6065\\-0.6065&1.1\end{pmatrix}\begin{pmatrix}1\\0.2\end{pmatrix}\approx(1.162,\,-0.459)$.`,
          String.raw`Posterior mean: $\mu_*=k_*^\top\alpha=0.8825\,(1.162-0.459)\approx0.621$. The value lies between the two readings (0.2 and 1) and is pulled toward the prior mean 0 by the noise and by the kernel's decay with distance.`,
          String.raw`Posterior variance: $\sigma_*^2=k(x_*,x_*)-k_*^\top K_y^{-1}k_*$. By symmetry $K_y^{-1}k_*=\tfrac{0.8825}{1.1+0.6065}(1,1)=0.5171(1,1)$, so the quantity subtracted is $2(0.8825)(0.5171)=0.9127$ and $\sigma_*^2=1-0.9127\approx0.0873$, $\sigma_*\approx0.295$.`,
          String.raw`The 95% band is $0.621\pm1.96(0.295)\approx[0.04,\,1.20]$. The prior standard deviation was 1, so the two readings cut the uncertainty by 70%. The variance did not use $y$ at all, so you could plan where to measure next before collecting data.`
        ],
        result: String.raw`The drift at 0.5 is estimated as 0.62 with standard deviation 0.30 (a variance of 0.087). The posterior mean is a kernel-weighted combination of the data, and the posterior variance is the prior variance minus what the data explain. In practice the solve is done by Cholesky of $K+\sigma^2I$, costing $O(n^3)$, which is the main reason exact GPs are limited to a few thousand points.`
      }
    ],
    takeaway: "Under the joint Gaussian model, the observed value affects the conditional mean but not the conditional covariance. Use linear solves rather than explicit matrix inversion in code.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Condition a three-dimensional Gaussian on two coordinates",
        question: String.raw`$(X_1,X_2,X_3)\sim\mathcal N(\mu,\Sigma)$ with $\mu=(1,2,3)$ and $\Sigma=\begin{pmatrix}4&2&1\\2&3&1\\1&1&2\end{pmatrix}$. Find the distribution of $X_1$ given $X_2=3$ and $X_3=1$. How does the variance compare with the marginal, and why does the observed value not affect it?`,
        hint: String.raw`Partition into $X_1$ and $Y=(X_2,X_3)$. Solve linear systems with $\Sigma_{YY}$ instead of forming its inverse.`,
        answer: [
          String.raw`Blocks: $\Sigma_{XY}=(2,\,1)$ and $\Sigma_{YY}=\begin{pmatrix}3&1\\1&2\end{pmatrix}$ with determinant 5. The observed deviation is $y-\mu_Y=(3-2,\ 1-3)=(1,-2)$.`,
          String.raw`Solve $\Sigma_{YY}u=(1,-2)$: $u=\tfrac15\begin{pmatrix}2&-1\\-1&3\end{pmatrix}\begin{pmatrix}1\\-2\end{pmatrix}=(0.8,\,-1.4)$.`,
          String.raw`Conditional mean: $1+\Sigma_{XY}u=1+2(0.8)+1(-1.4)=1.2$.`,
          String.raw`Conditional variance: solve $\Sigma_{YY}v=\Sigma_{YX}=(2,1)$ to get $v=(0.6,\,0.2)$, so $\operatorname{Var}(X_1\mid Y)=4-(2\cdot0.6+1\cdot0.2)=4-1.4=2.6$.`,
          String.raw`Result: $X_1\mid X_2=3,X_3=1\sim\mathcal N(1.2,\,2.6)$. The marginal variance 4 shrank by 35%. The variance reduction $\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}$ depends only on $\Sigma$, not on the observed $y$, which is a Gaussian-specific property. For non-Gaussian models, how much you learn generally depends on the value observed.`
        ]
      },
      {
        tag: "Real world · sensor fusion",
        title: "Combine a prior and two noisy measurements",
        question: String.raw`A true value $\theta$ has prior $\mathcal N(10,\,9)$. Two independent instruments report $y_1=12$ (noise variance 4) and $y_2=11$ (noise variance 1). Find the posterior mean and variance. Show that updating one instrument at a time gives the same answer, and write the effective weight each source receives.`,
        hint: "In Gaussian conditioning, precisions (inverse variances) add. The posterior mean is the precision-weighted average.",
        answer: [
          String.raw`Precisions: prior $1/9=0.111$, instrument 1 gives $1/4=0.25$, instrument 2 gives $1/1=1$. The posterior precision is the sum, $1.3611$, so the posterior variance is $1/1.3611\approx0.735$.`,
          String.raw`Mean $=0.735\,(10/9+12/4+11/1)=0.735\times15.111\approx11.10$.`,
          String.raw`Weights are the precision shares: prior $0.111/1.361\approx0.082$, instrument 1 $0.184$ and instrument 2 $0.735$. They sum to 1, and $0.082(10)+0.184(12)+0.735(11)\approx11.10$.`,
          String.raw`Sequential check: after instrument 1, the precision is $0.111+0.25=0.361$, the variance is $2.769$ and the mean is $(1.111+3)/0.361=11.385$. Adding instrument 2 gives precision $1.361$ and mean $(0.361\cdot11.385+1\cdot11)/1.361=11.10$, the same answer. Order does not matter when the noises are independent.`,
          "Interpretation: the posterior variance 0.735 is smaller than the best single instrument's variance of 1. The low-noise instrument dominates, and the weak prior barely moves the result. If the instrument noise is underestimated, the posterior is overconfident, so noise variances should be calibrated first."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Zeros in the precision matrix mean conditional independence",
        question: String.raw`$X_1,X_2,X_3$ is a zero-mean, unit-variance Gaussian chain with $\operatorname{Corr}(X_i,X_j)=0.5^{|i-j|}$. (a) What is $\operatorname{Corr}(X_1,X_3)$? (b) Compute $\operatorname{Cov}(X_1,X_3\mid X_2)$ using the Schur complement. (c) Show that the precision matrix has a zero in position $(1,3)$. (d) What is the general link between the precision matrix and conditional covariances?`,
        hint: String.raw`Condition on $X_2$ with $\Sigma_{22}=1$ and subtract $\Sigma_{\cdot2}\Sigma_{2\cdot}$ from the $(X_1,X_3)$ block. Compare with the inverse matrix.`,
        answer: [
          String.raw`(a) $\operatorname{Corr}(X_1,X_3)=0.5^2=0.25$, so the chain looks dependent marginally.`,
          String.raw`(b) The $(X_1,X_3)$ block is $\begin{pmatrix}1&0.25\\0.25&1\end{pmatrix}$, and $\Sigma_{\cdot2}=(0.5,0.5)^\top$. The Schur complement is $\begin{pmatrix}1&0.25\\0.25&1\end{pmatrix}-\begin{pmatrix}0.25&0.25\\0.25&0.25\end{pmatrix}=\begin{pmatrix}0.75&0\\0&0.75\end{pmatrix}$. Given $X_2$ the covariance is zero, so (for a Gaussian) $X_1$ and $X_3$ are conditionally independent.`,
          String.raw`(c) The inverse is $\Sigma^{-1}=\tfrac43\begin{pmatrix}1&-0.5&0\\-0.5&1.25&-0.5\\0&-0.5&1\end{pmatrix}$, which is tridiagonal. Its $(1,3)$ entry is exactly 0.`,
          String.raw`(d) For any partition, $\operatorname{Cov}(X_A\mid X_B)=(\Lambda_{AA})^{-1}$ where $\Lambda=\Sigma^{-1}$. Here $1/\Lambda_{11}=3/4=0.75$ is the variance of $X_1$ given $X_2$ and $X_3$, matching the conditional variance found in (b). A zero off-diagonal $\Lambda_{ij}$ means $X_i\perp X_j$ given all the remaining variables.`,
          String.raw`The trap is mixing up two kinds of sparsity: a zero in $\Sigma$ means marginal independence, a zero in $\Lambda$ means conditional independence. Graphical lasso estimates a sparse $\Lambda$, Gaussian Markov random fields and Kalman smoothers exploit the tridiagonal structure for $O(n)$ computation, and the check with the $2\times2$ matrix $\begin{pmatrix}4&3\\3&5\end{pmatrix}$, where $1/\Lambda_{11}=2.2=4-9/5$, confirms the identity.`
        ]
      }
    ]
  },
  "c:linear-transformations-of-gaussians": {
    intro: "An affine transformation multiplies a vector by a matrix and then adds a fixed offset. It preserves Gaussianity because any linear combination of its outputs is a linear combination of the original variables plus a constant. Cross-covariances transform along with variances.",
    formula: String.raw`X\sim\mathcal N(\mu,\Sigma)\quad\Longrightarrow\quad AX+b\sim\mathcal N(A\mu+b,A\Sigma A^\top)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Simulate correlated normals with a Cholesky factor",
        problem: String.raw`Using independent standard normals $Z_1,Z_2$, simulate $(X,Y)$ jointly normal with means 1 and 0, $\operatorname{Var}X=4$, $\operatorname{Var}Y=9$ and $\operatorname{Cov}(X,Y)=3$. Give the transformation, verify its covariance, and find the distribution of $X-Y$ and $P(X>Y)$.`,
        steps: [
          String.raw`We need a matrix $L$ with $LL^\top=\Sigma=\begin{pmatrix}4&3\\3&9\end{pmatrix}$. Take it lower triangular: $l_{11}^2=4\Rightarrow l_{11}=2$; $l_{21}l_{11}=3\Rightarrow l_{21}=1.5$; $l_{21}^2+l_{22}^2=9\Rightarrow l_{22}=\sqrt{6.75}\approx2.598$.`,
          String.raw`Set $X=1+2Z_1$ and $Y=1.5Z_1+2.598Z_2$. Check: $\operatorname{Cov}(X,Y)=2\cdot1.5=3$, $\operatorname{Var}Y=2.25+6.75=9$, $\operatorname{Var}X=4$. This is a valid recipe because $AZ+b\sim\mathcal N(b,AA^\top)$ for $Z\sim\mathcal N(0,I)$.`,
          String.raw`For the difference use $A=(1,-1)$: $$X-Y\sim\mathcal N\big(1-0,\ \operatorname{Var}X+\operatorname{Var}Y-2\operatorname{Cov}\big)=\mathcal N(1,\,4+9-6)=\mathcal N(1,\,7).$$ In the $Z$ coordinates $X-Y=1+0.5Z_1-2.598Z_2$ with variance $0.25+6.75=7$, as a cross-check.`,
          String.raw`$P(X>Y)=P(X-Y>0)=\Phi(1/\sqrt7)=\Phi(0.378)\approx0.647$. Standardizing by the standard deviation $\sqrt7\approx2.646$ is what turns the shifted normal into a standard normal probability.`,
          String.raw`Simulation of $10^6$ draws gives an empirical covariance matrix $\begin{pmatrix}4.001&2.999\\2.999&8.992\end{pmatrix}$ and $P(X>Y)=0.6471$, which agrees with the exact calculation to three decimals. Using the symmetric square root of $\Sigma$ instead of $L$ yields different samples with the same distribution.`
        ],
        result: String.raw`Use $X=1+2Z_1$, $Y=1.5Z_1+2.598Z_2$. Then $X-Y\sim\mathcal N(1,7)$ and $P(X>Y)\approx0.647$. A Cholesky factor needs a positive definite $\Sigma$. For a singular $\Sigma$ it fails, and a pivoted or eigen factorization works instead.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Portfolio variance through a factor model",
        problem: String.raw`Three stocks follow $r=Bf+\varepsilon$, with independent factors market and value having variances 1.0 and 0.25 (in squared percent). Loadings are A: (1.2, 0.5), B: (0.8, $-0.3$), C: (1.0, 0). Idiosyncratic variances are 0.5, 0.4, 0.3. Weights are (0.5, 0.3, 0.2). Find the portfolio variance without building the covariance matrix, then verify.`,
        steps: [
          String.raw`Because $r$ is a linear map of the Gaussian vector $(f,\varepsilon)$, it is Gaussian with $\Sigma=B\Sigma_fB^\top+D$. The portfolio return $w^\top r$ has variance $w^\top\Sigma w=(B^\top w)^\top\Sigma_f(B^\top w)+w^\top Dw$.`,
          String.raw`Portfolio factor exposures: $B^\top w=(0.5\cdot1.2+0.3\cdot0.8+0.2\cdot1.0,\ \ 0.5\cdot0.5+0.3\cdot(-0.3)+0)=(1.04,\ 0.16)$.`,
          "Systematic variance: $1.04^2(1.0)+0.16^2(0.25)=1.0816+0.0064=1.088$.",
          "Idiosyncratic variance: $0.5^2(0.5)+0.3^2(0.4)+0.2^2(0.3)=0.125+0.036+0.012=0.173$.",
          String.raw`Total variance $=1.261$, a daily volatility of $\sqrt{1.261}\approx1.123\%$. Verification: building $\Sigma=\begin{pmatrix}2.0025&0.9225&1.2\\0.9225&1.0625&0.8\\1.2&0.8&1.3\end{pmatrix}$ and computing $w^\top\Sigma w$ also gives 1.261. About 86% of the variance (1.088/1.261) is factor risk.`,
          "The cost saving is what makes this practical. For 3,000 stocks and 10 factors, a full covariance matrix has about 4.5 million distinct entries while the factor form stores about 33,000 numbers (a factor of about 136), and its estimate is far less noisy."
        ],
        result: String.raw`The portfolio variance is 1.261 squared percent, a daily volatility of about 1.12%, and 86% of it comes from market and value exposures that the portfolio could hedge. Affine maps of Gaussians let risk be decomposed and computed from exposures alone, so risk systems carry $(B,\Sigma_f,D)$ instead of an $n\times n$ matrix.`
      }
    ],
    takeaway: "To simulate a correlated Gaussian, multiply independent standard normals by a factor L with LLᵀ = Σ, such as a Cholesky factor for positive definite Σ, then add the mean.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Comparing two correlated measurements",
        question: String.raw`$X\sim\mathcal N(8,4)$ and $Y\sim\mathcal N(5,9)$ are jointly normal with covariance 2. Find the distribution of $X-Y$, compute $P(X>Y)$, and decide whether $X+Y$ and $X-Y$ are independent. What error would an analyst make by ignoring the covariance?`,
        hint: String.raw`Use $\operatorname{Var}(X-Y)=\operatorname{Var}X+\operatorname{Var}Y-2\operatorname{Cov}$. For independence of $U$ and $V$, compute $\operatorname{Cov}(U,V)$.`,
        answer: [
          "$X-Y$ is normal with mean $8-5=3$ and variance $4+9-2(2)=9$, so the standard deviation is 3.",
          String.raw`$P(X>Y)=P(X-Y>0)=\Phi(3/3)=\Phi(1)\approx0.841$.`,
          String.raw`An analyst who treats the variables as independent would use variance $4+9=13$ and compute $\Phi(3/\sqrt{13})=\Phi(0.832)\approx0.797$. The positive covariance makes the difference less variable, so ignoring it understates the chance that $X$ exceeds $Y$.`,
          String.raw`For $U=X+Y$ and $V=X-Y$, $\operatorname{Cov}(U,V)=\operatorname{Var}X-\operatorname{Var}Y=4-9=-5\neq0$. For jointly normal variables zero covariance is equivalent to independence, so $U$ and $V$ are dependent here.`,
          String.raw`They would be independent exactly when $\operatorname{Var}X=\operatorname{Var}Y$, for example the classic case of two iid normals where the sum and the difference are independent normals. This fact underlies the derivation that the sample mean and sample variance of a normal sample are independent.`
        ]
      },
      {
        tag: "Real world · ML engineering",
        title: "The reparameterization trick in a variational autoencoder",
        question: String.raw`A VAE encoder outputs $\mu=(0.5,-1.0)$ and $\sigma=(0.8,0.3)$ for a diagonal Gaussian over $z\in\mathbb R^2$. (a) Produce a sample with $\varepsilon=(0.5,-1.2)$. (b) Compute $E\|z\|^2$. (c) Compute $\mathrm{KL}(\mathcal N(\mu,\operatorname{diag}\sigma^2)\,\|\,\mathcal N(0,I))$. (d) Why sample as $\mu+\sigma\odot\varepsilon$ instead of drawing $z$ directly?`,
        hint: String.raw`Write $z=\mu+\sigma\odot\varepsilon$ with $\varepsilon\sim\mathcal N(0,I)$. The KL for a diagonal Gaussian is a sum over coordinates.`,
        answer: [
          String.raw`(a) $z=\mu+\sigma\odot\varepsilon=(0.5+0.8\cdot0.5,\ -1.0+0.3\cdot(-1.2))=(0.9,\,-1.36)$.`,
          String.raw`(b) $E\|z\|^2=\|\mu\|^2+\sum_i\sigma_i^2=(0.25+1.00)+(0.64+0.09)=1.25+0.73=1.98$. This uses $E[z_i^2]=\mu_i^2+\sigma_i^2$.`,
          String.raw`(c) $\mathrm{KL}=\tfrac12\sum_i(\sigma_i^2+\mu_i^2-1-\ln\sigma_i^2)$. Coordinate 1: $0.64+0.25-1-\ln0.64=0.336$. Coordinate 2: $0.09+1-1-\ln0.09=2.498$. The sum is $2.834$ and half of it is $\approx1.417$. The small $\sigma_2=0.3$ pays most of the penalty, because the posterior is far tighter than the prior.`,
          String.raw`(d) The affine form $z=\mu+\sigma\odot\varepsilon$ moves the randomness into $\varepsilon$, which does not depend on the parameters. Then $\partial z/\partial\mu=1$ and $\partial z/\partial\sigma=\varepsilon$, so gradients of the reconstruction loss flow through $z$ to the encoder. Sampling $z\sim\mathcal N(\mu,\sigma^2)$ as a black box has no such path.`,
          String.raw`The trick works because affine maps preserve Gaussianity: $\mu+\sigma\odot\varepsilon\sim\mathcal N(\mu,\operatorname{diag}\sigma^2)$ exactly. With a full covariance $\Sigma=LL^\top$ one uses $z=\mu+L\varepsilon$ with a Cholesky factor. Practical implementations output $\ln\sigma^2$ so that $\sigma$ stays positive.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Whitening is only defined up to a rotation",
        question: String.raw`For $\Sigma=\begin{pmatrix}4&2\\2&3\end{pmatrix}$, check that both $W_1=\Sigma^{-1/2}$ and $W_2=L^{-1}$ (with $\Sigma=LL^\top$ the Cholesky factorization) turn $X\sim\mathcal N(0,\Sigma)$ into identity-covariance data. How do the two outputs relate? When do you prefer each, and what fails if $\Sigma$ is singular?`,
        hint: String.raw`$\operatorname{Cov}(WX)=W\Sigma W^\top$. If $W_1\Sigma W_1^\top=W_2\Sigma W_2^\top=I$, look at $Q=W_2W_1^{-1}$.`,
        answer: [
          String.raw`The Cholesky factor is $L=\begin{pmatrix}2&0\\1&1.414\end{pmatrix}$, so $W_2=L^{-1}=\begin{pmatrix}0.5&0\\-0.354&0.707\end{pmatrix}$. The symmetric root has $W_1=\Sigma^{-1/2}\approx\begin{pmatrix}0.579&-0.199\\-0.199&0.679\end{pmatrix}$. Numerically both give $W\Sigma W^\top=I$.`,
          String.raw`Relation: $Q=W_2W_1^{-1}\approx\begin{pmatrix}0.960&0.281\\-0.281&0.960\end{pmatrix}$ satisfies $QQ^\top=I$ and $\det Q=1$. It is a rotation by about $16.3^\circ$, and $W_2=QW_1$. Since $\operatorname{Cov}(QY)=Q\,I\,Q^\top=I$, any rotation of whitened data is again white. Hence all whitening matrices are $Q\Sigma^{-1/2}$.`,
          String.raw`Which to use: $\Sigma^{-1/2}$ (ZCA) is symmetric and stays closest to the original coordinates, which is useful for images and interpretable features. Eigenvector (PCA) whitening aligns axes with components and allows truncating small ones. Cholesky whitening is triangular and depends on the variable order (each output removes the effect of earlier variables), which suits sequential or autoregressive models.`,
          "The same $L$ run forward generates samples: $X=LZ$. The covariance only fixes the whitening up to this rotation, so identity covariance says nothing about the orientation of the features.",
          String.raw`If $\Sigma$ is singular there is a direction with zero variance. $\Sigma^{-1/2}$ does not exist, Cholesky fails, and dividing by a tiny eigenvalue $\lambda$ amplifies noise by $1/\sqrt\lambda$. Use a pseudo-inverse that drops those directions, or regularize with $\Sigma+\epsilon I$ (a common choice is about $10^{-5}$ times the largest eigenvalue).`
        ]
      }
    ]
  },
  "c:mixture-models": {
    intro: "A mixture first draws a hidden component label with weights summing to one, then draws an observation from that component. The resulting density averages component densities at each point. A mixture of different Gaussians is generally not a single Gaussian and may have multiple peaks.",
    formula: String.raw`f(x)=\sum_k\pi_k f_k(x),\quad \sum_k\pi_k=1,\quad P(Z=k\mid x)=\frac{\pi_k f_k(x)}{\sum_j\pi_j f_j(x)}`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Mean, spread and tail of a two-path latency mixture",
        problem: String.raw`An API serves 95% of requests from a fast path with latency $\mathcal N(20,5^2)$ ms and 5% from a slow path (cache miss) with latency $\mathcal N(200,50^2)$ ms. Find the mean and standard deviation of latency, $P(\text{latency}>100\text{ ms})$ and the 99th percentile. Compare with a single normal that has the same mean and standard deviation.`,
        steps: [
          "Mean by the law of total expectation: $0.95(20)+0.05(200)=19+10=29$ ms. This value is typical of neither path, since the fast path is near 20 and the slow path near 200.",
          "Variance by the law of total variance. Within-component part: $0.95(25)+0.05(2500)=23.75+125=148.75$. Between-component part: $0.95(20-29)^2+0.05(200-29)^2=76.95+1462.05=1539$. The total is $1687.75$, a standard deviation of $41.1$ ms. The slow 5% of requests generate about 94% of the variance.",
          String.raw`Tail by conditioning on the path: $P(L>100)=0.95\,P(\mathcal N(20,5^2)>100)+0.05\,P(\mathcal N(200,50^2)>100)\approx0+0.05\,\Phi(2)=0.05\times0.9772\approx0.0489$. The fast path contributes essentially nothing (16 standard deviations away).`,
          String.raw`The 99th percentile $x$ satisfies $0.95\,\Phi(\tfrac{x-20}{5})+0.05\,\Phi(\tfrac{x-200}{50})=0.99$. For any $x$ near the slow mode the fast term is 1, so $0.95+0.05\,\Phi(\tfrac{x-200}{50})=0.99$ gives $\Phi=0.8$, so $x=200+0.8416\times50\approx242$ ms.`,
          String.raw`A single normal with mean 29 and sd 41.1 would put the 99th percentile at $29+2.326\times41.1\approx124.6$ ms, and would assign substantial probability to negative latencies. The mixture's median is only 20.3 ms and its 95th percentile is 39.9 ms.`
        ],
        result: String.raw`Mean 29 ms, standard deviation 41.1 ms, $P(L>100)\approx4.9\%$ and a 99th percentile of about 242 ms, nearly twice the 125 ms that a moment-matched normal predicts. A latency SLO must be set on percentiles per path, because the mean (29 ms) describes almost no actual request. The slow cache-miss path is the place to optimize.`
      },
      {
        tag: "Real world · customer segmentation",
        title: "One EM iteration for a Gaussian mixture",
        problem: String.raw`Log monthly spend for four customers is $-0.5,\ 1.2,\ 2.8,\ 3.5$. A two-component mixture has weights $0.6$ and $0.4$, means $0$ and $3$, and unit variances. Run one EM iteration: compute the responsibilities, then the updated weights and means. Confirm that the likelihood increases.`,
        steps: [
          String.raw`E-step: the responsibility is the posterior component probability $r_{ik}=\dfrac{\pi_k\,\mathcal N(x_i\mid\mu_k,1)}{\sum_j\pi_j\,\mathcal N(x_i\mid\mu_j,1)}$. The weighted densities (component 1, component 2) are $(0.2112,\,0.0004)$ at $-0.5$, $(0.1165,\,0.0316)$ at $1.2$, $(0.0047,\,0.1564)$ at $2.8$ and $(0.0005,\,0.1408)$ at $3.5$.`,
          String.raw`Normalizing gives the probability of component 2 for each customer: $0.002,\ 0.213,\ 0.971,\ 0.996$. The customer at 1.2 is mostly component 1 but keeps a 21% soft claim on component 2, information that hard assignment would discard.`,
          String.raw`Effective counts are the column sums of $r$: $N_1=1.818$ and $N_2=2.182$ (they total 4). The new weights are $N_k/4=(0.455,\,0.545)$.`,
          String.raw`Means are responsibility-weighted averages, $\mu_k=\sum_ir_{ik}x_i/N_k$: $\mu_1\approx0.297$ and $\mu_2\approx2.961$. The first component moves toward the low-spend customers and the second settles near 3.`,
          String.raw`The log-likelihood $\sum_i\ln\sum_k\pi_k\mathcal N(x_i\mid\mu_k,1)$ rises from $-7.245$ to $-6.978$ with only weights and means updated (variances held at 1). EM never decreases the likelihood, but it converges to a local maximum and depends on its initialization.`
        ],
        result: "After one iteration the weights are (0.455, 0.545) and the means (0.297, 2.961), with the log-likelihood improved from $-7.245$ to $-6.978$. The soft responsibilities let each customer influence both segments in proportion to their evidence. In practice you run EM from several starts, regularize the variances, and choose the number of components with a criterion such as BIC."
      }
    ],
    takeaway: "Mixture variance includes both spread within components and the spread of component means. Do not just average component variances.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Fat tails from a regime mixture",
        question: String.raw`Daily returns are a mixture: 90% of days are calm, with return $\mathcal N(0,1^2)$ percent, and 10% are stressed, with $\mathcal N(0,3^2)$ percent. Find the variance, the kurtosis, the share of variance contributed by stressed days, and $P(|r|>5\%)$. Compare the last number with a normal that has the same variance.`,
        hint: String.raw`For a zero-mean mixture, $E[r^4]=\sum_k\pi_k\,3\sigma_k^4$. Kurtosis is $E[r^4]/\operatorname{Var}(r)^2$.`,
        answer: [
          String.raw`Variance: $0.9(1)+0.1(9)=1.8$ percent squared, a standard deviation of $1.342\%$. Stressed days contribute $0.1\times9/1.8=50\%$ of the variance although they are only 10% of days.`,
          String.raw`Fourth moment: $E[r^4]=3(0.9\cdot1+0.1\cdot81)=3\times9=27$. Kurtosis $=27/1.8^2=8.33$, against 3 for any normal. A simulation of $4\times10^6$ days gives 8.36. Mixing scales produces excess kurtosis even though each component is normal.`,
          String.raw`Tail: $P(|r|>5)=0.9\cdot2\bar\Phi(5)+0.1\cdot2\bar\Phi(5/3)\approx0+0.1\times0.0956\approx0.00956$.`,
          String.raw`For a normal with sd 1.342, $P(|r|>5)=2\bar\Phi(3.73)\approx1.9\times10^{-4}$. The mixture is about 49 times more likely to produce a 5% move, which is the kind of gap that explains why a Gaussian risk model understates crash frequency.`,
          "The trap is to conclude that \"sum of normals is normal\" applies here. That applies to adding random variables. A mixture picks one distribution at random per observation, and it is generally not normal. A volatility-regime model, a GARCH model or a Student-$t$ model are the standard ways to capture this behavior."
        ]
      },
      {
        tag: "Real world · fraud detection",
        title: "Posterior fraud probability from a two-component mixture",
        question: String.raw`Log transaction amounts are $\mathcal N(3.5,0.8^2)$ for legitimate and $\mathcal N(5,1^2)$ for fraudulent transactions, and the fraud prior is 0.5%. Compute $P(\text{fraud}\mid x)$ at $x=4,5,6$. At what log amount does the posterior pass 50%, and what changes if the prior is 5%? What does this say about using amount alone?`,
        hint: "Use Bayes' rule on mixture components. In log-odds form, posterior log-odds = prior log-odds + log of the density ratio.",
        answer: [
          String.raw`Prior log-odds: $\ln(0.005/0.995)=-5.293$. The posterior probability is $\dfrac{0.005\,f_1(x)}{0.005\,f_1(x)+0.995\,f_0(x)}$ with $f_1$ the fraud density.`,
          "Evaluating: at $x=4$ the posterior is $0.0030$ (0.3%), at $x=5$ it is $0.0228$ (2.3%), and at $x=6$ it is $0.2435$ (24%). Even a 6 on the log scale, which is more than 3 standard deviations above the legitimate mean, leaves fraud at only 24% likely because fraud is rare.",
          String.raw`The 50% crossing is at $x\approx6.38$ (an amount of about $e^{6.38}\approx590$ currency units if the logs are natural logs). Because the variances differ, the log-odds are a quadratic in $x$ and there are two crossing points; the other lies far in the left tail where legitimate density is tiny, which matters if you extrapolate.`,
          String.raw`With a 5% prior the odds rise by a factor of about 10.5, and the posterior at $x=5$ becomes $0.196$, at $x=6$ becomes $0.771$, and the 50% point moves down to $x\approx5.56$. The decision threshold depends on the base rate, not only on the likelihoods.`,
          "Interpretation: amount alone cannot separate the classes well, since the components overlap heavily. A production model uses many features, calibrates scores to the true base rate (and corrects for any downsampling of legitimate traffic), and sets the alert threshold from review capacity and error costs."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why the Gaussian mixture likelihood has no maximum",
        question: String.raw`You fit a two-component Gaussian mixture by maximum likelihood to just the two points $x_1=0$ and $x_2=1$. Take $\pi=(0.5,0.5)$, component 1 as $\mathcal N(0,\sigma_1^2)$ and component 2 as $\mathcal N(0.5,1)$. Show the likelihood grows without bound as $\sigma_1\to0$. What are the consequences for EM, and name two remedies. What other symmetry makes the optimum non-unique?`,
        hint: "Look at the density of the mixture at the data point that sits exactly at the mean of component 1. The other data point only sees a bounded density.",
        answer: [
          String.raw`At $x_1=0$: $f(0)=0.5\,\mathcal N(0\mid0,\sigma_1^2)+0.5\,\mathcal N(0\mid0.5,1)=\dfrac{0.5}{\sigma_1\sqrt{2\pi}}+0.176$, which tends to infinity like $0.1995/\sigma_1$.`,
          String.raw`At $x_2=1$: $f(1)=0.5\,\mathcal N(1\mid0,\sigma_1^2)+0.176$, and the first term is at most about $e^{-1/(2\sigma_1^2)}/\sigma_1\to0$, so $f(1)\to0.176$ stays bounded and positive. The likelihood $f(0)f(1)\to\infty$.`,
          String.raw`Numerically the log-likelihood is $-2.19$ at $\sigma_1=1$, $-0.96$ at $0.1$, $1.26$ at $0.01$ and $3.56$ at $0.001$. A single component can "memorize" a data point and dominate the likelihood, so the global maximum is a degenerate spike, while the useful solutions are local maxima.`,
          String.raw`Consequences: EM can drift into such a spike when a component has few points (its responsibility sum shrinks and its variance collapses toward zero). Remedies: lower-bound the variance ($\sigma^2\ge\epsilon$), add a prior or penalty (a Wishart or inverse-gamma prior, MAP-EM), or use many restarts and discard collapsed solutions. Held-out likelihood exposes the overfitting.`,
          "Separately, the model has label switching: swapping the labels of the components gives the same density, so there are $K!$ equivalent maxima. This is harmless for density estimation but breaks naive averaging of parameters across runs or bootstrap samples, so align labels first."
        ]
      }
    ]
  },
  "c:change-of-variables-for-densities": {
    intro: "Changing coordinates stretches or compresses small regions, but each region must keep its probability. For a smooth invertible transformation on the support, multiply the old density at the inverse point by the absolute determinant of the inverse Jacobian. A Jacobian is the matrix of first derivatives and its determinant measures local volume change.",
    formula: String.raw`Y=g(X),\qquad f_Y(y)=f_X(g^{-1}(y))\left|\det Dg^{-1}(y)\right|`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Density, median, mean and tail probability of a lognormal price",
        problem: String.raw`A stock starts at $S_0=100$ and ends the year at $S=S_0e^{R}$ with $R\sim\mathcal N(0.05,\,0.2^2)$. Derive the density of $S$. Then find its median, mean and mode, the density at $S=105$, and $P(S>120)$.`,
        steps: [
          String.raw`The map $s=S_0e^{r}$ is strictly increasing, so each price has exactly one preimage. Its inverse is $r=\ln(s/S_0)$, whose derivative is $dr/ds=1/s$. Probability in a small interval is preserved, so $f_S(s)=f_R(\ln(s/S_0))\cdot\left|\dfrac{dr}{ds}\right|$.`,
          String.raw`That gives $$f_S(s)=\frac{1}{s\,\sigma\sqrt{2\pi}}\exp\!\Big(-\frac{(\ln(s/S_0)-\mu)^2}{2\sigma^2}\Big),\quad s>0.$$ The factor $1/s$ is the Jacobian. Leaving it out gives a function that is not a density (it does not integrate to 1).`,
          String.raw`At $s=105$: the standardized log is $(\ln1.05-0.05)/0.2\approx-0.006$, so $\phi\approx0.3989$ and $f_S(105)\approx0.3989/(105\times0.2)\approx0.0190$ per unit price.`,
          String.raw`Location summaries. Median: $S_0e^{\mu}=105.13$, since a monotone map carries the median of $R$ to the median of $S$. Mean: $S_0e^{\mu+\sigma^2/2}=100e^{0.07}=107.25$ from the normal moment generating function. Mode: $S_0e^{\mu-\sigma^2}=100e^{0.01}=101.01$. The order mode < median < mean reflects the right skew.`,
          String.raw`Tail: $P(S>120)=P(R>\ln1.2)=1-\Phi\!\big(\tfrac{0.1823-0.05}{0.2}\big)=1-\Phi(0.662)\approx0.254$.`
        ],
        result: String.raw`$S$ is lognormal with median 105.13, mean 107.25 and mode 101.01, and $P(S>120)\approx25.4\%$. The mean exceeds the median because of the convexity of $e^{R}$ (the $\sigma^2/2$ term), which is why "expected price" and "typical price" differ. Option pricing under Black-Scholes uses exactly this density.`
      },
      {
        tag: "Real world · generative modeling",
        title: "Exact log-likelihood through one coupling layer of a normalizing flow",
        problem: String.raw`A normalizing flow maps $z\sim\mathcal N(0,I_2)$ to $x$ by one coupling layer: $x_1=z_1$ and $x_2=z_2\,e^{s(z_1)}+t(z_1)$ with $s=\tanh$ and $t(z_1)=z_1^2$. For $z=(1,\,0.5)$, find $x$ and the exact log density $\log p_X(x)$. Why do flows use this triangular structure?`,
        steps: [
          String.raw`Forward pass: $s(1)=\tanh1=0.7616$, so $x_1=1$ and $x_2=0.5\,e^{0.7616}+1=0.5(2.1417)+1\approx2.0708$. The image point is $x=(1,\,2.0708)$.`,
          String.raw`The Jacobian $\partial x/\partial z$ is $\begin{pmatrix}1&0\\ \partial x_2/\partial z_1&e^{s(z_1)}\end{pmatrix}$. It is lower triangular, so its determinant is the product of the diagonal, $e^{s(z_1)}=2.1417$. The messy entry $\partial x_2/\partial z_1$ (which contains derivatives of $s$ and $t$) never enters.`,
          String.raw`Change of variables: $\log p_X(x)=\log p_Z(z)-\log|\det J|$. The base term is $-\ln(2\pi)-\tfrac12(1^2+0.5^2)=-1.8379-0.625=-2.4629$.`,
          String.raw`Subtract $\log\det J=s(z_1)=0.7616$: $\log p_X(x)=-2.4629-0.7616\approx-3.2245$.`,
          String.raw`Sanity check: near this point the layer stretches area by $e^{0.7616}\approx2.14$, so probability mass is spread over a larger area and the density must fall by exactly that factor, which is the $-0.7616$ in the log. If the layer instead contracted area, the correction would be positive.`
        ],
        result: String.raw`The image is $x\approx(1,\,2.071)$ and $\log p_X(x)\approx-3.2245$. The determinant of a general $d\times d$ Jacobian costs $O(d^3)$, but the coupling structure makes it a sum of $d/2$ scalars, and the inverse $z_2=(x_2-t(x_1))e^{-s(x_1)}$ is also cheap. Together these make exact likelihood training and fast sampling possible for flows.`
      }
    ],
    takeaway: "Use the inverse derivative and its absolute value; for several invertible branches add the contributions from all valid inverse points.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Density of a square when the inverse has two branches",
        question: String.raw`$X$ is uniform on $(-1,1)$ and $Y=X^2$. Find the density of $Y$, verify it integrates to 1, and compute $E[Y]$ and $P(Y<0.25)$. What goes wrong if you keep only the branch $x=\sqrt y$?`,
        hint: String.raw`For each $y\in(0,1)$ there are two preimages, $\pm\sqrt y$. Add the contribution of each, using $|dx/dy|=1/(2\sqrt y)$.`,
        answer: [
          String.raw`Branches $x=\pm\sqrt y$, each with $|dx/dy|=\dfrac1{2\sqrt y}$ and $f_X=\tfrac12$. Summing the two contributions: $f_Y(y)=2\cdot\tfrac12\cdot\dfrac1{2\sqrt y}=\dfrac1{2\sqrt y}$ for $0<y<1$.`,
          String.raw`Normalization: $\int_0^1\dfrac{dy}{2\sqrt y}=\big[\sqrt y\big]_0^1=1$. The density is unbounded near 0 but integrable.`,
          String.raw`$E[Y]=\int_0^1y\cdot\dfrac1{2\sqrt y}dy=\tfrac12\int_0^1\sqrt y\,dy=\tfrac13$, matching $E[X^2]=\int_{-1}^1x^2\cdot\tfrac12dx=\tfrac13$ computed without any change of variables. Also $P(Y<0.25)=\sqrt{0.25}=0.5$, i.e. $P(|X|<0.5)=0.5$, and a simulation gives 0.500.`,
          String.raw`Keeping only one branch gives $\dfrac1{4\sqrt y}$, whose integral is $\tfrac12$, a quick sign that mass is missing. Always check that the transformed density integrates to 1.`,
          String.raw`The general rule for non-monotone $g$ is $f_Y(y)=\sum_{x:\,g(x)=y}f_X(x)/|g'(x)|$. Where $g'(x)=0$ (here $x=0$) the density becomes singular, which is the origin of the $y^{-1/2}$ spike.`
        ]
      },
      {
        tag: "Real world · Monte Carlo simulation",
        title: "Inverse-transform sampling for service times",
        question: String.raw`A queueing simulation needs exponential service times with mean 3 minutes, but the random number generator only supplies $U\sim\text{Uniform}(0,1)$. Derive a sampler, verify with the change-of-variables formula that it has the right density, compute $P(X>5)$, and explain why both $-3\ln U$ and $-3\ln(1-U)$ are valid.`,
        hint: "If $X=F^{-1}(U)$ then $U=F(X)$. Apply the change-of-variables formula to $U=F(X)$ with $f_U=1$.",
        answer: [
          String.raw`The exponential CDF with mean 3 is $F(x)=1-e^{-x/3}$. Solving $u=F(x)$ gives $x=-3\ln(1-u)$, so $X=-3\ln(1-U)$.`,
          String.raw`Check: $U=F(X)$ and $f_U(u)=1$ on $(0,1)$, so $f_X(x)=f_U(F(x))\,|F'(x)|=F'(x)=\tfrac13e^{-x/3}$, which is the exponential density with mean 3. The same argument shows why this works for any continuous CDF.`,
          String.raw`$1-U$ is also uniform on $(0,1)$ (the map $u\mapsto1-u$ has $\left|\dfrac{d(1-u)}{du}\right|=1$ and preserves the interval), so $-3\ln U$ is equally valid and saves one subtraction.`,
          String.raw`$P(X>5)=e^{-5/3}\approx0.189$. A simulation of $10^6$ draws gives a sample mean 3.00 and $P(X>5)=0.1887$; the median is $3\ln2\approx2.08$ minutes, noticeably below the mean.`,
          String.raw`Limitation: the method needs a computable inverse CDF. When it does not exist in closed form one uses numerical inversion, rejection sampling or a different transform (for example Box-Muller for normals). The wrong turn here would be to take $-3U$ or $3\ln U$ without checking the support and the density.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "The ratio of two standard normals is Cauchy",
        question: String.raw`$X,Y$ are independent $\mathcal N(0,1)$. Use a change of variables to find the density of $Z=X/Y$. Then compute $P(|Z|<1)$, and say what the result implies about $E[Z]$ and about averaging many such ratios.`,
        hint: String.raw`Use $(X,Y)\mapsto(Z,W)=(X/Y,\,Y)$, so $X=ZW$ and $Y=W$. The Jacobian determinant has absolute value $|W|$. Then integrate out $W$.`,
        answer: [
          String.raw`The inverse map is $x=zw$, $y=w$ with Jacobian matrix $\begin{pmatrix}w&z\\0&1\end{pmatrix}$, so $|\det|=|w|$. The joint density is $f_{Z,W}(z,w)=\dfrac{|w|}{2\pi}e^{-w^2(1+z^2)/2}$.`,
          String.raw`Integrate out $w$ using symmetry: $\int_{-\infty}^\infty|w|e^{-aw^2/2}dw=2/a$ with $a=1+z^2$. So $f_Z(z)=\dfrac{1}{2\pi}\cdot\dfrac{2}{1+z^2}=\dfrac{1}{\pi(1+z^2)}$, the standard Cauchy density.`,
          String.raw`$P(|Z|<1)=\dfrac{2}{\pi}\arctan1=\dfrac12$. Intuition: $|X|<|Y|$ is a symmetric event between two iid variables. A simulation of $10^6$ ratios gives 0.5004.`,
          String.raw`The Cauchy distribution has no mean because $\int|z|f_Z(z)\,dz$ diverges logarithmically, and its variance is infinite. The sample mean of $n$ iid Cauchy variables is again standard Cauchy for every $n$, so averaging never helps.`,
          "Practical reading: ratios of noisy quantities with a denominator that can be near zero (return on a tiny base, a click-through rate on few impressions, a signal-to-noise ratio) produce heavy tails. Use medians, winsorizing, or model the numerator and denominator separately. Also note that the Jacobian factor $|w|$ is what carries the answer, and dropping the absolute value would give a negative density for $w<0$."
        ]
      }
    ]
  },
  "c:sample-mean-and-sample-variance": {
    intro: "The sample mean summarizes a dataset’s center and the sample variance measures squared deviations from that center. When observations are independent draws from the same population, the variance with denominator n − 1 is unbiased. Once the sample mean is fitted, the n deviations must add to zero, leaving only n − 1 freely varying deviations.",
    formula: String.raw`\bar x=\frac1n\sum_{i=1}^n x_i,\qquad s^2=\frac1{n-1}\sum_{i=1}^n(x_i-\bar x)^2\quad(n>1)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Prove that dividing by n-1 is unbiased, and check it exactly on a coin",
        problem: String.raw`An interviewer asks: "Let $x_1,\dots,x_n$ be iid with mean $\mu$ and variance $\sigma^2$. Prove $E\!\left[\frac1{n-1}\sum(x_i-\bar x)^2\right]=\sigma^2$, say what goes wrong with the divisor $n$, and verify the claim exactly for a fair coin with $n=2$."`,
        steps: [
          String.raw`Add and subtract $\mu$ inside each deviation: $x_i-\bar x=(x_i-\mu)-(\bar x-\mu)$. Squaring and summing, the cross term is $-2(\bar x-\mu)\sum(x_i-\mu)=-2n(\bar x-\mu)^2$, so $$\sum_i(x_i-\bar x)^2=\sum_i(x_i-\mu)^2-n(\bar x-\mu)^2.$$`,
          String.raw`Take expectations. The first sum has expectation $n\sigma^2$. For the second, $E(\bar x-\mu)^2=\operatorname{Var}(\bar x)=\sigma^2/n$ because the observations are independent, so $E[n(\bar x-\mu)^2]=\sigma^2$.`,
          String.raw`Therefore $E\sum(x_i-\bar x)^2=(n-1)\sigma^2$. Dividing by $n-1$ is unbiased, while dividing by $n$ has expectation $\tfrac{n-1}{n}\sigma^2$, a bias of $-\sigma^2/n$. The sample mean is fitted to the same data, so the deviations are closer to their own center than to the true $\mu$. They also satisfy $\sum(x_i-\bar x)=0$, which leaves $n-1$ degrees of freedom.`,
          String.raw`Exact check: fair coin, $\sigma^2=0.25$, $n=2$. The outcomes $(0,0)$ and $(1,1)$ give $s^2=0$. The outcomes $(0,1)$ and $(1,0)$ have mean 0.5 and deviations $\pm0.5$, so $\sum(x_i-\bar x)^2=0.5$ and $s^2=0.5/1=0.5$. Each case has probability $\tfrac12$, so $E[s^2]=0.25=\sigma^2$.`,
          String.raw`With divisor $n=2$ the same four outcomes give $E=0.125=\tfrac12\sigma^2$, exactly the predicted factor $(n-1)/n$. Also $E[s]=\tfrac12\sqrt{0.5}\approx0.354<0.5=\sigma$: by Jensen's inequality the square root of an unbiased variance estimator is biased downward.`
        ],
        result: String.raw`$E[s^2]=\sigma^2$ under independence with a common variance, and the divisor $n$ underestimates by the factor $(n-1)/n$. The correction matters most for small samples, where 20% or more can be lost. It is unbiasedness of $s^2$ only: the standard deviation $s$ is still biased, and the proof needs independence (see the correlated-data question below).`
      },
      {
        tag: "Real world · streaming metrics",
        title: "Computing variance on a stream without catastrophic cancellation",
        problem: String.raw`A monitoring job tracks the variance of clock readings that sit near $10^9$: the first four are 1,000,000,004; 1,000,000,007; 1,000,000,013; 1,000,000,016. The service computes $(\sum x^2-n\bar x^2)/(n-1)$ in 64-bit floating point and reports $-170.67$, a negative variance. Find the true value and a stable one-pass algorithm.`,
        steps: [
          String.raw`True value: the mean is $1{,}000{,}000{,}010$, the deviations are $-6,-3,3,6$, so $\sum(x_i-\bar x)^2=36+9+9+36=90$ and $s^2=90/3=30$.`,
          String.raw`Why the naive formula fails: $\sum x^2\approx4\times10^{18}$ and $n\bar x^2$ is nearly identical, while their difference is only 90. Double precision keeps about 16 significant digits, so numbers near $4\times10^{18}$ are spaced hundreds of units apart. Subtracting two nearly equal large numbers leaves pure rounding error (here $-170.67$).`,
          String.raw`Welford's update processes one value at a time: $\delta=x_k-m_{k-1}$, $m_k=m_{k-1}+\delta/k$, $M_k=M_{k-1}+\delta\,(x_k-m_k)$. The running means (minus $10^9$) are $4,\ 5.5,\ 8,\ 10$.`,
          String.raw`The running sums of squares are $M=0,\ 4.5,\ 42,\ 90$. For example at $k=3$, $\delta=13-5.5=7.5$ and $M_3=4.5+7.5\times(13-8)=42$. Finally $s^2=M_4/(n-1)=90/3=30$, exactly.`,
          String.raw`Welford only ever squares small deviations from a current mean, so nothing large gets subtracted. Parallel workers can merge their summaries $(n,m,M)$ with Chan's rule $M=M_a+M_b+\delta^2\,\tfrac{n_an_b}{n_a+n_b}$, where $\delta=m_b-m_a$. A cheaper alternative is to subtract any fixed reference value from every reading first, since variance is shift invariant.`
        ],
        result: "The true sample variance is 30. The naive formula returned $-170.67$ through catastrophic cancellation, while Welford's algorithm returns 30 exactly. Any streaming dashboard, feature store or online normalization layer should use Welford or a pairwise merge. A negative variance is a reliable symptom of this bug."
      }
    ],
    takeaway: "Dividing by n describes the average squared deviation of the observed list; dividing by n − 1 targets an unbiased population variance under independent identical sampling.",
    practice: [
      {
        tag: "Interview · data science",
        title: "How noisy is a variance estimate, and is s unbiased?",
        question: String.raw`Data are iid normal with $\sigma=10$. (a) For $n=26$, what is the standard deviation of $s^2$? (b) Compute the relative standard deviation of $s^2$ for $n=5$. (c) Is $s$ an unbiased estimator of $\sigma$? Quantify for $n=5$ with $E[s]=c_4\sigma$ and $c_4(5)=0.940$.`,
        hint: String.raw`For normal data, $(n-1)s^2/\sigma^2\sim\chi^2_{n-1}$, and a $\chi^2_k$ variable has variance $2k$.`,
        answer: [
          String.raw`$\operatorname{Var}(s^2)=\sigma^4\cdot\dfrac{2(n-1)}{(n-1)^2}=\dfrac{2\sigma^4}{n-1}$. For $n=26$ and $\sigma^2=100$: $\sqrt{2/25}\times100=28.3$, so $s^2$ is $100\pm28$, a relative error of 28%.`,
          String.raw`For $n=5$ the relative standard deviation is $\sqrt{2/4}=0.707$, i.e. 71%. A variance estimated from five points can easily be off by a factor of two, so intervals for $\sigma^2$ come from the $\chi^2$ distribution and are very asymmetric.`,
          String.raw`$E[s^2]=\sigma^2$ exactly, but $s=\sqrt{s^2}$ is concave in $s^2$, so Jensen's inequality gives $E[s]<\sigma$. The exact factor for normal data is $c_4(n)=\sqrt{\tfrac2{n-1}}\,\tfrac{\Gamma(n/2)}{\Gamma((n-1)/2)}$.`,
          "Values: $c_4(2)=0.798$, $c_4(5)=0.940$, $c_4(10)=0.973$, $c_4(26)=0.990$. For $n=5$ the typical $s$ is 6% too small, which also means a control-chart or Sharpe-ratio denominator is too small, so the resulting z-scores are too large.",
          "The trap is to say \"unbiased variance implies unbiased standard deviation\". It does not, and the same Jensen argument applies to any nonlinear transformation of an unbiased estimator."
        ]
      },
      {
        tag: "Real world · A/B testing",
        title: "Pooled versus Welch standard error with unequal groups",
        question: "Treatment has $n_1=1000$ users with sample standard deviation $s_1=10$ and control has $n_2=200$ users with $s_2=30$. The observed difference in means is 3. Compute the z-statistic with a pooled-variance standard error and with a Welch standard error. Which should be trusted, and why do they differ?",
        hint: String.raw`Pooled: $s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$ and $SE=s_p\sqrt{1/n_1+1/n_2}$. Welch: $SE=\sqrt{s_1^2/n_1+s_2^2/n_2}$.`,
        answer: [
          String.raw`Welch: $SE=\sqrt{100/1000+900/200}=\sqrt{0.1+4.5}=2.145$, so $z=3/2.145=1.40$ and the two-sided p-value is about 0.16.`,
          String.raw`Pooled: $s_p^2=(999\cdot100+199\cdot900)/1198=232.9$, and $SE=\sqrt{232.9\,(1/1000+1/200)}=1.182$. Then $z=3/1.182=2.54$ and $p\approx0.011$.`,
          "The pooled estimate understates the standard error by 45% and flips the verdict from \"not significant\" to \"significant at 5%\". The cause is that pooling weights each group's variance by its sample size, so the small, noisy control group (variance 900) is mostly diluted by the large, quiet treatment group.",
          "But the standard error of the difference is dominated by the noisier group, because it contributes $900/200=4.5$ against $100/1000=0.1$. Pooling is valid only when the variances are equal, or when the sample sizes are equal (in which case pooled and Welch coincide).",
          "Use Welch by default, with its degrees-of-freedom adjustment for small samples. Also check heavy tails (a few extreme users can inflate $s_2$) and think about whether unequal variance reflects a real treatment effect on dispersion."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Sample variance and the sample mean with correlated observations",
        question: String.raw`Observations $x_1,\dots,x_n$ each have variance $\sigma^2$ and every pair has correlation $\rho$ (for example 50 days of returns sharing a common regime, with $\rho=0.2$). Find $E[s^2]$ and $\operatorname{Var}(\bar x)$. By how much does the usual $s^2/n$ understate the variance of the mean, and what does this do to a t-statistic?`,
        hint: String.raw`Start from $E\sum(x_i-\bar x)^2=n\sigma^2-nE(\bar x-\mu)^2$, which does not need independence, and compute $\operatorname{Var}(\bar x)$ from the covariance structure.`,
        answer: [
          String.raw`$\operatorname{Var}(\bar x)=\dfrac1{n^2}\big[n\sigma^2+n(n-1)\rho\sigma^2\big]=\dfrac{\sigma^2}{n}\,\big(1+(n-1)\rho\big)$. For $n=50$, $\rho=0.2$ the factor is $1+9.8=10.8$.`,
          String.raw`Using the identity $\sum(x_i-\bar x)^2=\sum(x_i-\mu)^2-n(\bar x-\mu)^2$ and taking expectations: $E=n\sigma^2-\sigma^2(1+(n-1)\rho)=\sigma^2(n-1)(1-\rho)$. So $E[s^2]=\sigma^2(1-\rho)$, which is $0.8\sigma^2$ here. A simulation of 200,000 samples gives 0.7998.`,
          String.raw`The usual estimate of $\operatorname{Var}(\bar x)$ is $s^2/n$ with expectation $0.8\sigma^2/50=0.016\sigma^2$, while the truth is $0.216\sigma^2$. It is understated by a factor of $13.5$ (the standard error by a factor of 3.7).`,
          "A t-statistic built from this standard error is inflated about 3.7 times, so a true $t$ of 0.6 would be reported as roughly 2.2, \"significant\" by accident. The two errors compound: positive correlation shrinks the sample variance and enlarges the true variance of the mean.",
          String.raw`The effective sample size is $n/(1+(n-1)\rho)=50/10.8\approx4.6$ independent observations. Remedies: cluster-robust or Newey-West standard errors, block bootstrap, or aggregating to independent units first. The classic setting is time series, repeated measures per user, and MCMC chains.`
        ]
      }
    ]
  },
  "c:the-law-of-large-numbers": {
    intro: "The law of large numbers says the sample mean approaches the population mean as the number of independent, identically distributed observations with a finite mean grows. In the weak form, the chance of being farther from the mean than any fixed positive tolerance goes to zero.",
    formula: String.raw`P(|\bar X_n-\mu|>\varepsilon)\longrightarrow 0\quad(n\to\infty,\ \varepsilon>0)`,
    visual: {kind:"plot",x:"Independent fair tosses",y:"Running heads fraction",series:[{label:"One possible running fraction",points:[[10,0.7],[20,0.65],[50,0.54],[100,0.56],[200,0.515],[500,0.496],[1000,0.503]]},{label:"True probability",points:[[10,0.5],[1000,0.5]]}],caption:"A running average can move away from its target for a while even when it tends toward that target over time."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "The law of large numbers does not make heads and tails even out",
        problem: "A trader argues: \"After 1,000,000 fair coin flips the law of large numbers guarantees heads and tails are nearly equal, so if heads is ahead after a long run, tails must catch up.\" Quantify the typical gap $|H-n/2|$ at $n=10^6$, the deviation of the fraction, and the chance that the counts are exactly equal. What does the argument get wrong?",
        steps: [
          String.raw`$H\sim\text{Binomial}(n,\tfrac12)$ has mean $n/2$ and standard deviation $\sqrt n/2=500$ for $n=10^6$. So the count gap is of order hundreds, not zero.`,
          String.raw`The typical absolute gap is $E|H-n/2|\approx\dfrac{\sqrt n}{2}\sqrt{2/\pi}\approx399$ heads. The gap grows like $\sqrt n$, so more flips make the absolute difference larger on average, not smaller.`,
          String.raw`The law of large numbers is a statement about the fraction: $H/n$ has standard deviation $\tfrac1{2\sqrt n}=0.0005$ at $n=10^6$, which shrinks. A gap of 400 on a million flips is a fraction error of 0.04 percentage points. Both statements are true and compatible.`,
          String.raw`The probability that $H=n/2$ exactly is about $\sqrt{2/(\pi n)}=7.98\times10^{-4}$ (the exact binomial value is $7.98\times10^{-4}$), roughly 1 in 1,250, and it keeps falling as $n$ grows.`,
          "Future flips are independent of the past, so a lead of 500 heads is not corrected: the expected lead after any further flips is still 500. The fraction converges because the lead is diluted by a growing denominator, not because tails compensate. Believing in compensation is the gambler's fallacy."
        ],
        result: "At $n=10^6$ the typical head-minus-tail imbalance is about 400 flips (standard deviation 500), the fraction of heads is within about 0.0005 of one half, and exact equality has probability under 0.1%. The law of large numbers concerns averages, not totals, and it works by dilution. In trading terms, a streak of wins is not \"due\" for a reversal if returns are independent."
      },
      {
        tag: "Real world · derivatives pricing",
        title: "How many Monte Carlo paths does an option price need?",
        problem: String.raw`A desk prices an at-the-money European call ($S_0=K=100$, zero rate, volatility 20%, one year) by simulating $S_T=100\,e^{-0.02+0.2Z}$ and averaging $\max(S_T-100,0)$. The Black-Scholes value is 7.966. How accurate is the estimate with 10,000 paths, and how many paths give a one-cent error at 95% confidence?`,
        steps: [
          String.raw`The payoffs are iid with a finite mean, which is the value we want since $E[\max(S_T-K,0)]$ is the risk-neutral price. By the law of large numbers the average converges to $7.966$ as the number of paths grows.`,
          String.raw`The payoff standard deviation is computed exactly from $E[\text{payoff}^2]=236.45$: $\sqrt{236.45-7.966^2}=13.15$. The payoff is highly dispersed relative to its mean, because over half of the paths pay zero and a few pay a lot.`,
          String.raw`The standard error with $N=10^4$ paths is $13.15/\sqrt{10^4}=0.131$, so the 95% half-width is $1.96\times0.131\approx0.258$, or 3.2% of the price. A single 10,000-path run may easily be off by 25 cents.`,
          String.raw`For a half-width of $\varepsilon$ we need $N=(1.96\,\sigma/\varepsilon)^2$. With $\varepsilon=0.01$ this is $(1.96\times13.15/0.01)^2\approx6.65\times10^6$ paths, while $\varepsilon=0.10$ needs $66{,}461$. Ten times more accuracy costs a hundred times more paths.`,
          "Sanity check with $10^7$ simulated paths: the estimate is 7.962, within one standard error ($0.004$) of 7.966. Variance reduction is cheaper than brute force: antithetic pairs cut the variance by about 68% in this example, and using $S_T$ (whose mean is known to be 100) as a control variate cuts it by about 79%, since the payoff correlates 0.89 with $S_T$."
        ],
        result: String.raw`With 10,000 paths the price is 7.97 plus or minus 0.26. A one-cent error needs about 6.6 million paths without variance reduction, or about 1.4 million with a control variate. The law of large numbers guarantees convergence but the $1/\sqrt N$ rate (with the payoff's own dispersion as the constant) determines the compute budget.`
      }
    ],
    takeaway: "Convergence does not mean every larger sample is closer to the mean, or that an early run of heads makes tails more likely next.",
    practice: [
      {
        tag: "Interview · data science",
        title: "How many coin tosses for a 1% margin? Three answers, three guarantees",
        question: String.raw`You want $P(|\hat p-0.5|\ge0.01)\le0.05$ for a fair coin. How many tosses does each of Chebyshev, Hoeffding and the central limit theorem require? Why do they differ, and which would you quote as a guarantee?`,
        hint: String.raw`Chebyshev: $\operatorname{Var}(\hat p)=0.25/n$. Hoeffding: $P(|\hat p-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}$. CLT: $\varepsilon=1.96\sqrt{0.25/n}$.`,
        answer: [
          String.raw`Chebyshev: $\dfrac{0.25}{n\,(0.01)^2}\le0.05\Rightarrow n\ge\dfrac{0.25}{0.05\times10^{-4}}=50{,}000$.`,
          String.raw`Hoeffding: $2e^{-2n(10^{-4})}\le0.05\Rightarrow n\ge\dfrac{\ln40}{2\times10^{-4}}=18{,}444$.`,
          String.raw`CLT: $1.96\times\dfrac{0.5}{\sqrt n}\le0.01\Rightarrow n\ge(98)^2=9{,}604$.`,
          "They differ because they use different information. Chebyshev uses only the variance, so it must cover the worst distribution. Hoeffding adds boundedness and gets exponential tails. The CLT uses the exact normal shape in the limit, giving the smallest number, but it is an approximation with no guarantee at finite $n$.",
          "For a rigorous guarantee, quote Hoeffding (18,444, valid for every $n$). For planning with a fair coin, 9,604 is right to within a fraction of a percent. Chebyshev wastes about 5 times the data. The law of large numbers says only that the probability tends to zero, and these inequalities attach numbers to the rate."
        ]
      },
      {
        tag: "Real world · insurance",
        title: "Why an insurer needs many policies: surplus grows like N, risk like the square root of N",
        question: "Each policy independently pays a claim of 10,000 USD with probability 0.02 (mean claim cost 200 USD, standard deviation 1,400 USD) and the premium is 250 USD. Compute the probability that total claims exceed total premiums for $N=1{,}000$ and $N=10{,}000$ policies. Explain the role of the law of large numbers and where it is not enough.",
        hint: String.raw`Total claims have mean $200N$ and standard deviation $1400\sqrt N$. Premiums are $250N$. Use a normal approximation, then check against the binomial.`,
        answer: [
          String.raw`Per policy, the standard deviation is $10{,}000\sqrt{0.02\times0.98}=1{,}400$ USD and the margin is $250-200=50$ USD.`,
          String.raw`$N=1000$: mean claims 200,000, standard deviation $1400\sqrt{1000}=44{,}272$, premiums 250,000. The margin of 50,000 is $z=1.13$ standard deviations, so the loss probability is about 0.129 (exact binomial: more than 25 claims has probability 0.110).`,
          String.raw`$N=10{,}000$: mean 2,000,000, standard deviation 140,000, premiums 2,500,000. The margin of 500,000 is $z=3.57$, giving a probability of about $1.8\times10^{-4}$ (exact binomial: more than 250 claims has probability $2.5\times10^{-4}$).`,
          String.raw`The law of large numbers says the average claim per policy converges to 200, so profit per policy converges to 50. The margin grows like $N$ while the standard deviation grows like $\sqrt N$, so the ratio improves like $\sqrt N$. That is why risk pooling works.`,
          "It is not enough when claims are correlated (a hurricane hits many policies at once, so there is no independence and the effective sample size does not grow with $N$), when the loss distribution has a very heavy tail (infinite variance), or when the mean itself is misestimated. Reinsurance and catastrophe models exist for exactly these cases."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When averaging does not help: the Cauchy distribution",
        question: String.raw`Let $X_1,\dots,X_n$ be iid standard Cauchy, with density $\frac1{\pi(1+x^2)}$. Show that $\bar X_n$ is also standard Cauchy for every $n$, compute $P(|\bar X_n|>1)$, and explain precisely which assumption of the law of large numbers fails. What happens for a Pareto tail with finite mean but infinite variance?`,
        hint: "The characteristic function of a standard Cauchy is $e^{-|t|}$. The characteristic function of a sum of independent variables is the product.",
        answer: [
          String.raw`The characteristic function of $\bar X_n$ is $\big(e^{-|t|/n}\big)^n=e^{-|t|}$, the same as a single draw. A characteristic function determines the distribution, so $\bar X_n$ is standard Cauchy for every $n$.`,
          String.raw`Hence $P(|\bar X_n|>1)=1-\tfrac2\pi\arctan1=\tfrac12$ for all $n$, not tending to 0. A simulation with $n=1,10,100,1000$ gives 0.502, 0.494, 0.504, 0.498.`,
          String.raw`The failure is the assumption of a finite mean. The Cauchy has $E|X|=\infty$, so $\mu$ does not exist and there is nothing for $\bar X_n$ to converge to. Averaging can even make it worse in practice, since one huge draw dominates the average.`,
          String.raw`For a Pareto tail $P(X>x)=x^{-\alpha}$ with $1<\alpha<2$ (for example $\alpha=1.5$ with mean 3) the mean exists, so the law of large numbers holds, but the variance is infinite, so there is no central limit theorem. The error shrinks only like $n^{1/\alpha-1}=n^{-1/3}$ rather than $n^{-1/2}$, and the limiting law is a stable (non-normal) distribution.`,
          "Practical consequence: for heavy-tailed quantities such as operational losses, latencies or returns during crises, a sample mean can be unstable even with large $n$. Use medians, trimmed means, median-of-means or tail models, and check the tail index before trusting normal confidence intervals."
        ]
      }
    ]
  },
  "c:the-central-limit-theorem": {
    intro: "For independent, identically distributed draws with finite positive variance, the central limit theorem (CLT) gives an approximately standard normal distribution for the centered and scaled sample mean at large sample sizes. It describes variation across repeated samples, not the shape of the raw observations.",
    formula: String.raw`\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}\mathcal N(0,1),\qquad \bar X_n\approx\mathcal N(\mu,\sigma^2/n)`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Probability that 100 dice sum to at least 380",
        problem: String.raw`You roll 100 fair six-sided dice. Estimate $P(\text{sum}\ge380)$ by hand using the central limit theorem, say why a continuity correction matters, and compare with the exact value.`,
        steps: [
          String.raw`One die has mean $3.5$ and variance $35/12\approx2.917$. For 100 independent dice the sum $S$ has mean $350$ and variance $291.7$, so the standard deviation is $17.08$.`,
          String.raw`The sum is integer valued. The event $S\ge380$ is the same as $S>379.5$, so the continuity correction puts the boundary half a unit below the first included integer.`,
          String.raw`Standardize: $z=\dfrac{379.5-350}{17.08}=1.727$. The upper tail $P(Z>1.727)\approx0.0421$.`,
          "Without the correction, $z=30/17.08=1.756$ and the tail is $0.0395$, which is about 6% too low. The correction matters because half a unit is about 3% of a standard deviation at the boundary, where the density is large relative to the tail probability.",
          String.raw`Exact value by convolving 100 die distributions: $P(S\ge380)=0.04203$. The corrected normal estimate $0.0421$ agrees to three significant figures. Sanity check: the sum is bounded by $[100,600]$ whereas the normal has infinite support, but at about 14 standard deviations from either bound the truncation is irrelevant.`
        ],
        result: String.raw`$P(\text{sum}\ge380)\approx0.042$, from $S\approx\mathcal N(350,\,17.08^2)$ with a continuity correction (exact 0.04203). The central limit theorem works well here because dice are symmetric and bounded, and 100 terms are plenty. In an interview, stating mean, variance, standard deviation and the half-unit correction explicitly is what the answer is graded on.`
      },
      {
        tag: "Real world · A/B testing",
        title: "Sample size for detecting a lift from 5.0% to 5.5% conversion",
        problem: "A growth team will run an A/B test on checkout conversion. Baseline conversion is 5.0% and they want to detect an absolute lift to 5.5% with a two-sided 5% significance level and 80% power. How many users per arm do they need, and how long will it run at 10,000 users a day?",
        steps: [
          String.raw`By the central limit theorem, each arm's conversion rate is approximately normal, so $\hat p_B-\hat p_A\approx\mathcal N\big(\Delta,\ \tfrac{p_A(1-p_A)+p_B(1-p_B)}{n}\big)$ with $\Delta=0.005$.`,
          "The variance numerator is $0.05(0.95)+0.055(0.945)=0.0475+0.05198=0.099475$.",
          String.raw`We reject when $|\hat p_B-\hat p_A|>1.96\,SE$ and want this to happen 80% of the time under the alternative, which requires $\Delta=(1.96+0.8416)\,SE$. Solving for $n$: $$n=\frac{(1.96+0.8416)^2\,(0.099475)}{\Delta^2}=\frac{7.849\times0.099475}{2.5\times10^{-5}}\approx31{,}231\ \text{per arm}.$$`,
          String.raw`Check the approximation: the expected number of conversions per arm is about $31{,}231\times0.05=1{,}561$, far above the usual threshold of 10 to 30, so the normal approximation is accurate. A simulation of 200,000 experiments at $n=31{,}232$ rejects in 80.0% of runs.`,
          String.raw`The sample size scales like $1/\Delta^2$: detecting a 0.25 point lift instead needs 4 times as many users. With 62,462 users in total at 10,000 per day the test needs about 6.2 days, which should be rounded up to a full week so that weekday and weekend behavior are both covered.`
        ],
        result: "About 31,200 users per arm (62,500 total), roughly one week of traffic. The central limit theorem turns \"detect a small difference in proportions\" into a one-line formula, and its two levers are the effect size (quadratic) and the variance. If the plan assumed a smaller lift than the business can actually expect, the cost is wasted weeks; if larger, the test is underpowered."
      }
    ],
    takeaway: "There is no universal sample-size cutoff where the approximation becomes accurate; strong skew, rare events and heavy tails can make convergence slow.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Skewness and the quality of the normal approximation",
        question: String.raw`Thirty iid exponential waiting times have mean 1 and standard deviation 1. Use the CLT to estimate $P(\bar X>1.3)$. The exact answer uses the Gamma distribution. How far off is the CLT, and how would you improve it without simulation?`,
        hint: String.raw`The sum of 30 exponentials is $\text{Gamma}(30,1)$. The skewness of the sum is $2/\sqrt{30}$. An Edgeworth correction adds $\frac{\gamma}{6}(z^2-1)\phi(z)$ to the upper tail.`,
        answer: [
          String.raw`CLT: $\bar X\approx\mathcal N(1,\,1/30)$, so $z=(1.3-1)\sqrt{30}=1.643$ and $P(Z>1.643)\approx0.0502$.`,
          String.raw`Exact: $\sum X_i\sim\text{Gamma}(30,1)$ and $P(\sum X_i>39)=0.0591$. The CLT is 15% too low in this tail, which is a sizable relative error even though the absolute error is under one percentage point.`,
          String.raw`The reason is skewness: the sum has skewness $\gamma=2/\sqrt{30}=0.365$, so the right tail is heavier than a normal's and the left tail lighter.`,
          String.raw`Edgeworth correction: $P(\bar X>1.3)\approx\bar\Phi(z)+\dfrac{\gamma}{6}(z^2-1)\phi(z)=0.0502+0.0609\times1.70\times0.1034\approx0.0609$. This removes most of the error (exact: 0.0591) with one extra term.`,
          "Lesson: normal approximations are most reliable in the center and least in the tails, where p-values and risk limits live. For skewed data you can transform first (log or square root), use the exact distribution when it is known (here Gamma), or bootstrap. The sample size \"30\" is not a universal threshold."
        ]
      },
      {
        tag: "Real world · ML evaluation",
        title: "Are two models on the same test set really different?",
        question: "Model A gets 1,748 of 2,000 test examples right (87.4%) and model B gets 1,770 (88.5%). Each accuracy has a 95% interval of about plus or minus 1.45 points. On the 158 examples where they disagree, B is right on 90 and A on 68. Is B significantly better? Compare an unpaired z-test with a paired (McNemar) test.",
        hint: "For the paired test only the disagreements matter. Under the null each disagreement favors B with probability 1/2, so use a binomial or its normal approximation.",
        answer: [
          String.raw`Per-model interval: $1.96\sqrt{0.874\times0.126/2000}=0.0145$. The intervals overlap, but overlap is not itself a valid test of a difference.`,
          String.raw`Unpaired: $SE=\sqrt{\tfrac{0.874(0.126)}{2000}+\tfrac{0.885(0.115)}{2000}}=0.0103$ and $z=0.011/0.0103=1.07$, with $p\approx0.29$.`,
          String.raw`Paired: under the null the 158 disagreements are Binomial$(158,\tfrac12)$, so the difference $90-68=22$ has standard deviation $\sqrt{158}=12.6$ and $z=22/12.6=1.75$, $p\approx0.080$ (the exact binomial test gives $0.094$).`,
          "The paired test uses a standard error of $0.0063$ on the accuracy difference instead of $0.0103$, because the two models make correlated errors on the same examples. Pairing removes the shared difficulty of each example.",
          String.raw`Neither test reaches 5%, so the 1.1 point gap is not established. Report the paired interval ($1.1\pm1.2$ points), run more data or several seeds, and remember that test-set noise is not the only source of variance (training seeds also matter). Looking at many benchmarks and reporting the best one adds a multiple-comparison problem.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When the central limit theorem is a bad approximation: rare events",
        question: String.raw`A page has conversion probability 0.001. With $n=1000$ visitors, compare the exact binomial and the normal approximation for $P(X=0)$ and $P(X\ge3)$. What is a better approximation, and how large must $n$ be for the normal one to be useful in the tails? State what the Berry-Esseen theorem guarantees.`,
        hint: "Here $np=1$. Compare with a Poisson(1). Apply the continuity correction to the normal approximation.",
        answer: [
          String.raw`Exact: $P(X=0)=0.999^{1000}=0.3677$ and $P(X\ge3)=0.0802$.`,
          String.raw`Normal with mean 1 and standard deviation $0.9995$ and continuity correction: $P(X=0)\approx\Phi(-0.5)=0.308$ (16% too low) and $P(X\ge3)\approx\bar\Phi(1.50)=0.0667$ (17% too low).`,
          String.raw`Poisson(1): $P(X=0)=e^{-1}=0.3679$ and $P(X\ge3)=0.0803$, matching the exact values to three digits. When $p$ is small, $\text{Bin}(n,p)\approx\text{Poisson}(np)$. The right limit here is Poisson, not normal.`,
          String.raw`Even at $n=10{,}000$ ($np=10$), the normal approximation still gives $P(X\ge15)\approx0.0773$ against the exact $0.0834$, a 7% error in the tail. A common rule of thumb asks for $np\ge10$ and $n(1-p)\ge10$, but tail accuracy needs more. For conversion rates around 0.1% you want thousands of conversions per arm, not thousands of users.`,
          String.raw`Berry-Esseen says that for iid variables the largest gap between the standardized CDF and the normal CDF is at most $C\rho/(\sigma^3\sqrt n)$, with $\rho=E|X-\mu|^3$. It is a bound on absolute CDF error that shrinks like $1/\sqrt n$ and grows with skewness. It does not control relative error in the tails, which is the quantity that matters for rare-event decisions. Use exact (binomial or Poisson) tests there.`
        ]
      }
    ]
  },
  "c:standard-error-and-the-1-sqrt-n-rule": {
    intro: "Standard error is the standard deviation of an estimator over repeated samples. For the mean of independent, identically distributed draws with standard deviation σ, averaging reduces standard error by the square root of the sample size. If σ is unknown, the sample standard deviation can estimate it.",
    formula: String.raw`\operatorname{SE}(\bar X)=\sigma/\sqrt n,\qquad \widehat{\operatorname{SE}}(\bar X)=s/\sqrt n,\qquad \widehat{\operatorname{SE}}(\hat p)=\sqrt{\hat p(1-\hat p)/n}`,
    visual: {kind:"plot",x:"Independent sample size",y:"Standard error (ms)",series:[{label:"Population SD 20 ms",points:[[4,10],[9,6.6667],[16,5],[25,4],[36,3.3333],[64,2.5],[100,2],[144,1.6667]]}],caption:"The curve flattens: halving the error from 4 to 2 takes an increase from 25 to 100 samples."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "How many years of data to trust a Sharpe ratio of 0.8?",
        problem: "A strategy earns a mean daily return of 5 basis points with a daily standard deviation of 100 basis points. Annualize the Sharpe ratio using 252 trading days, find its standard error, and say how many years of history are needed before the t-statistic reaches 2.",
        steps: [
          String.raw`Daily Sharpe ratio: $5/100=0.05$. Annualizing multiplies the mean by 252 and the standard deviation by $\sqrt{252}$, so the Sharpe ratio scales by $\sqrt{252}=15.87$ and equals $0.05\times15.87=0.794$.`,
          String.raw`The mean return over $T$ years has standard error $\sigma/\sqrt{T}$ in annual units, so the t-statistic is $t=\dfrac{\mu}{\sigma/\sqrt T}=SR\sqrt T$. For one year this is $t=0.794$.`,
          String.raw`The standard error of the annualized Sharpe ratio itself is approximately $1/\sqrt T$, which is 1 for one year and 0.5 for four years. A simulation of 100,000 four-year histories with true $SR=1$ gives a standard deviation of 0.5045, as predicted. So a measured Sharpe ratio of 0.8 from one year carries an uncertainty of about plus or minus 2.`,
          String.raw`Solve $SR\sqrt T=2$: $T=(2/0.794)^2\approx6.35$ years. Because $T$ scales as $1/SR^2$, halving the Sharpe ratio to 0.4 requires about 25 years of data, which is why modest strategies can never be validated from their own track record alone.`,
          "This ignores autocorrelation and fat tails, both of which increase the real standard error, and it ignores the many strategies that were tried before this one was chosen (a selection effect). A t-statistic of 2 is a minimum, not a proof."
        ],
        result: String.raw`The annualized Sharpe ratio is 0.79 with a standard error near $1/\sqrt T$, so one year of data gives $t\approx0.8$ and about 6.4 years are needed to reach $t=2$. The $1/\sqrt n$ rule, plus the squared dependence of required data on the signal-to-noise ratio, is the reason quants demand long histories, out-of-sample tests and multiple-testing corrections.`
      },
      {
        tag: "Real world · LLM evaluation",
        title: "Error bars on a benchmark score, including clustered questions",
        problem: "An LLM scores 72% on a 500-question benchmark. Compute the standard error and a 95% confidence interval, find how many questions are needed for plus or minus 1 point, and then redo the calculation if the questions come in 50 clusters of 10 (for example 10 questions per source document) with within-cluster correlation 0.2.",
        steps: [
          String.raw`Treat each question as a Bernoulli trial: $SE=\sqrt{\hat p(1-\hat p)/n}=\sqrt{0.72\times0.28/500}=0.0201$. The 95% interval is $0.72\pm1.96\times0.0201=0.72\pm0.039$, i.e. 68.1% to 75.9%.`,
          String.raw`For a margin of $\pm0.01$: $n=\dfrac{1.96^2\,\hat p(1-\hat p)}{0.01^2}=\dfrac{3.8416\times0.2016}{10^{-4}}=7{,}745$ questions. Each halving of the margin costs 4 times as many questions.`,
          String.raw`Clustering matters: questions from the same document share difficulty, so they are not independent. The design effect is $\text{DEFF}=1+(m-1)\rho=1+9\times0.2=2.8$ with cluster size $m=10$.`,
          String.raw`The effective sample size is $500/2.8\approx179$, and the standard error inflates by $\sqrt{2.8}=1.67$ to $0.0336$. The 95% interval becomes $0.72\pm0.066$, from 65.4% to 78.6%, which is 68% wider than the naive one.`,
          "Practically, this means comparing two models whose scores differ by 3 points on this benchmark is not conclusive. Use clustered standard errors or a bootstrap that resamples whole clusters, and pair the comparison across models on the same questions to reduce noise."
        ],
        result: String.raw`The naive interval is 72% plus or minus 3.9 points; accounting for clusters of 10 with correlation 0.2 it is plus or minus 6.6 points, equivalent to only 179 independent questions. Getting to plus or minus 1 point under independence needs about 7,700 questions. The $1/\sqrt n$ rule holds only for effectively independent observations, so ignoring clustering gives overconfident leaderboards.`
      }
    ],
    takeaway: "Four times as many independent observations halve the standard error; repeated or clustered readings can supply much less information than their count suggests.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Optimal allocation between a quiet and a noisy segment",
        question: String.raw`You can sample $N=400$ users in total from two strata with standard deviations $\sigma_1=10$ and $\sigma_2=30$. The metric of interest is the difference of the two stratum means, $\bar x_1-\bar x_2$. Compare the standard error of an equal split (200 and 200) with the Neyman allocation, and derive the optimal split.`,
        hint: String.raw`$\operatorname{Var}=\sigma_1^2/n_1+\sigma_2^2/n_2$. Minimize subject to $n_1+n_2=N$.`,
        answer: [
          String.raw`Equal split: $\operatorname{Var}=100/200+900/200=5$, so $SE=\sqrt5=2.236$.`,
          String.raw`Lagrange condition: $\sigma_1^2/n_1^2=\sigma_2^2/n_2^2=\lambda$ gives $n_i\propto\sigma_i$. This is the Neyman rule: sample each stratum in proportion to its standard deviation (and its population weight).`,
          String.raw`Here $n_1:n_2=10:30=1:3$, so $n_1=100$ and $n_2=300$. Then $\operatorname{Var}=100/100+900/300=4$ and $SE=2.0$.`,
          String.raw`The improvement is $1-2.0/2.236=10.6\%$ lower standard error from the same budget. Equivalently the equal split needs 25% more users ($5/4=1.25$) to match the optimal design.`,
          String.raw`The intuition: a noisy stratum needs more samples because each observation tells you less. With a very large ratio of standard deviations the gain grows. With cost differences, the rule becomes $n_i\propto\sigma_i/\sqrt{c_i}$ where $c_i$ is the cost per sample.`
        ]
      },
      {
        tag: "Real world · polling and audit",
        title: "Margin of error with design effect and a finite population",
        question: "A survey of $n=1000$ respondents finds 52% support. Compute the margin of error at 95% under simple random sampling. Then (a) apply a design effect of 1.5 from clustered sampling, and (b) separately, suppose instead the population is only $N=5{,}000$ and respondents are drawn without replacement with the finite population correction.",
        hint: String.raw`Standard error: $\sqrt{p(1-p)/n}$. Design effect multiplies the variance. The finite population correction multiplies the variance by $(N-n)/(N-1)$.`,
        answer: [
          String.raw`Simple random sampling: $SE=\sqrt{0.52\times0.48/1000}=0.0158$ and the margin is $1.96\times0.0158=3.10$ points.`,
          String.raw`(a) A design effect of 1.5 multiplies the variance, so the standard error is $0.0158\sqrt{1.5}=0.0194$ and the margin is $3.79$ points. The effective sample size is $1000/1.5=667$.`,
          "(b) With $N=5000$ the finite population correction multiplies the variance by $(5000-1000)/4999=0.800$, i.e. the standard error by $0.8945$: $SE=0.0141$ and the margin is $2.77$ points.",
          "The finite population correction matters only when the sample is a sizable fraction of the population (here 20%). For $n=1000$ out of 330 million it is 1.0000, which is why polls of any country do not depend on its size.",
          "Takeaway: precision depends on the absolute sample size, not the fraction sampled, until you sample a large fraction. A \"1% sample\" of a billion events is ten million observations, so the limit is almost never sample size but bias, which no amount of data removes."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Autocorrelated data and the effective sample size",
        question: String.raw`Daily returns follow an AR(1) process $x_t=\rho x_{t-1}+\varepsilon_t$ with $\rho=0.5$ and unit marginal variance. For large $n$, what is $\operatorname{Var}(\bar x)$ compared with the iid value $1/n$? What is the effective sample size, and how wrong is a naive t-statistic?`,
        hint: String.raw`$\operatorname{Var}(\bar x)\approx\frac{1}{n}\sum_{k=-\infty}^{\infty}\gamma_k$ with $\gamma_k=\rho^{|k|}$ for unit variance.`,
        answer: [
          String.raw`For large $n$, $n\operatorname{Var}(\bar x)\to\sum_{k=-\infty}^\infty\gamma_k=1+2\sum_{k\ge1}\rho^k=1+\dfrac{2\rho}{1-\rho}=\dfrac{1+\rho}{1-\rho}$ (the long-run variance).`,
          String.raw`With $\rho=0.5$: $(1.5)/(0.5)=3$, so $\operatorname{Var}(\bar x)\approx3/n$. A simulation with $n=1500$ gives $0.001978$ against the predicted $0.002$, while the naive value is $0.000667$.`,
          "The effective sample size is $n/3$: 1,500 autocorrelated observations carry the same information about the mean as only 500 independent ones.",
          String.raw`A naive t-statistic divides by a standard error that is too small by $\sqrt3=1.73$, so a true $t=1.2$ would be reported as 2.1 and wrongly flagged as significant. For $\rho=0.9$ the factor is 19 in variance and 4.4 in standard error.`,
          "Fixes: Newey-West or other heteroskedasticity-and-autocorrelation-consistent standard errors, a block bootstrap, or thinning the data. Positive autocorrelation is typical in smoothed signals, overlapping returns and MCMC output, so always report the effective sample size."
        ]
      }
    ]
  },
  "c:chebyshev-and-concentration-inequalities": {
    intro: "A concentration inequality bounds the probability that a random quantity strays far from its mean. Chebyshev’s inequality needs only a finite variance and applies to any such distribution. It follows by applying the nonnegative-variable bound P(Z ≥ a) ≤ E[Z]/a to the squared deviation.",
    formula: String.raw`P(|X-\mu|\ge t)\le \frac{\sigma^2}{t^2}\quad(t>0),\qquad P(|\bar X_n-\mu|\ge t)\le \frac{\sigma^2}{nt^2}\quad\text{for independent identical draws}`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Chebyshev, Cantelli and the normal at three standard deviations",
        problem: String.raw`A random variable has mean 0 and variance 1. Bound $P(|X|\ge3)$ with Chebyshev, bound the one-sided $P(X\ge3)$ with Cantelli, compare both with the normal answer, and construct a distribution that attains the Chebyshev bound.`,
        steps: [
          String.raw`Chebyshev: $P(|X-\mu|\ge k\sigma)\le1/k^2$. For $k=3$ this gives $P(|X|\ge3)\le1/9=0.111$.`,
          String.raw`Cantelli's one-sided version is $P(X-\mu\ge t)\le\dfrac{\sigma^2}{\sigma^2+t^2}$. With $t=3$ and $\sigma=1$ this gives $\tfrac1{1+9}=0.10$, tighter than the two-sided $1/9$ because the one-sided event only needs one tail.`,
          String.raw`For a normal, $P(|X|\ge3)=0.0027$, about 41 times smaller than Chebyshev. Chebyshev is loose for well-behaved distributions because it only uses the second moment and must hold for every distribution.`,
          String.raw`Tightness: take $X=\pm3$ with probability $1/18$ each and $X=0$ with probability $8/9$. Then $E[X]=0$, $E[X^2]=2\times\tfrac1{18}\times9=1$, so the variance is 1, and $P(|X|\ge3)=1/9$ exactly. The bound is attained, so no better bound is possible from the variance alone.`,
          String.raw`Proof sketch: apply Markov's inequality to the non-negative variable $(X-\mu)^2$ with threshold $k^2\sigma^2$: $P\big((X-\mu)^2\ge k^2\sigma^2\big)\le\sigma^2/(k^2\sigma^2)=1/k^2$.`
        ],
        result: String.raw`Chebyshev gives at most $1/9\approx11.1\%$, Cantelli gives at most 10% for one side, and the normal gives 0.27%. The three-point distribution shows $1/9$ cannot be improved without more assumptions. In practice a "three sigma event" is rare for a normal but can have probability up to 11% for a worst-case distribution, which is why risk limits should not rely on normality.`
      },
      {
        tag: "Real world · model validation",
        title: "How many test samples guarantee an accuracy estimate within 2 points?",
        problem: String.raw`A team wants the measured accuracy $\hat p$ of a classifier to be within 0.02 of the true accuracy with probability at least 99%. How many independent test examples do Hoeffding, Chebyshev and the central limit theorem each require, and how does the answer change when 20 candidate models are compared on the same test set?`,
        steps: [
          String.raw`Setup: $\varepsilon=0.02$, $\delta=0.01$. Each test example is a Bernoulli variable bounded in $[0,1]$, scored independently of the others, which is the only structure the bounds below need.`,
          String.raw`Hoeffding: $P(|\hat p-p|\ge\varepsilon)\le2e^{-2n\varepsilon^2}\le\delta$ gives $n\ge\dfrac{\ln(2/\delta)}{2\varepsilon^2}=\dfrac{\ln200}{8\times10^{-4}}=6{,}623$.`,
          String.raw`Chebyshev with the worst-case variance $p(1-p)\le\tfrac14$: $\dfrac{1/4}{n\varepsilon^2}\le\delta$ gives $n\ge\dfrac{1}{4\times4\times10^{-4}\times0.01}=62{,}500$. This is about 9.4 times more than Hoeffding, because polynomial tails are far weaker than exponential ones.`,
          String.raw`CLT: $2.576\times\dfrac{0.5}{\sqrt n}\le0.02$ gives $n\ge(64.4)^2=4{,}147$. This is the smallest, but it is an asymptotic approximation and not a guarantee.`,
          String.raw`For 20 models we need all of them to be accurate simultaneously. A union bound replaces $\delta$ by $\delta/20=0.0005$: $n\ge\dfrac{\ln(2/0.0005)}{8\times10^{-4}}=\dfrac{\ln4000}{8\times10^{-4}}=10{,}368$. The cost of comparing 20 models grows only logarithmically in the number of models: 1.57 times as many samples.`
        ],
        result: "Hoeffding needs 6,623 test examples, Chebyshev needs 62,500 and the CLT needs about 4,150; guaranteeing all 20 candidate models at once needs 10,368 by a union bound. Exponential concentration is why a held-out set of a few thousand examples is enough to evaluate many models, and why the logarithmic cost of the union bound is the quantitative basis of \"a bounded number of comparisons does not overfit the test set.\""
      }
    ],
    takeaway: "The bound can be loose or exceed one; assumptions like bounded independent observations allow sharper bounds such as Hoeffding’s inequality.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Markov and Chebyshev from just a mean and a variance",
        question: "API latency has mean 200 ms and standard deviation 100 ms, and nothing else is known. Bound the probability of a response slower than 1,000 ms using (a) Markov and (b) Chebyshev. Which is better, and why can neither be tightened without more assumptions?",
        hint: "Markov needs a non-negative variable. For Chebyshev write the event as a deviation from the mean of $800$ ms.",
        answer: [
          String.raw`Markov (latency is non-negative): $P(L\ge1000)\le\dfrac{E[L]}{1000}=\dfrac{200}{1000}=0.20$.`,
          String.raw`Chebyshev: $L\ge1000$ means $L-200\ge800=8\sigma$, so $P(L\ge1000)\le P(|L-200|\ge800)\le\dfrac1{64}=0.0156$. This is 12.8 times tighter, because it uses the variance too.`,
          String.raw`A one-sided Cantelli bound is better still: $\dfrac{\sigma^2}{\sigma^2+t^2}=\dfrac{10^4}{10^4+6.4\times10^5}=0.0154$, a small improvement here.`,
          "Neither can be tightened using only the mean and variance. Each is attained by some distribution, the Chebyshev case by a three-point distribution like the one in the example. With more structure (for instance an exponential tail) the true probability is much lower: an exponential with mean 200 gives $e^{-5}=0.0067$.",
          "For service-level objectives, a distribution-free bound is a useful sanity check, but latency is heavy tailed, so check the empirical 99th and 99.9th percentiles directly instead of inferring them from the mean and standard deviation."
        ]
      },
      {
        tag: "Real world · reliability",
        title: "Server failures: Markov, Chebyshev, Chernoff and the exact tail",
        question: String.raw`A fleet has 1,000 servers, each failing independently on a given day with probability 0.01, so the expected number of failures is $\mu=10$. Bound $P(X\ge25)$ with Markov, Chebyshev and the Chernoff bound, and compare with the exact value.`,
        hint: String.raw`Chernoff for a sum of independent Bernoullis: $P(X\ge(1+\delta)\mu)\le\left(\dfrac{e^{\delta}}{(1+\delta)^{1+\delta}}\right)^{\mu}$. Here $\delta=1.5$.`,
        answer: [
          String.raw`Markov: $P(X\ge25)\le\dfrac{10}{25}=0.40$.`,
          String.raw`Chebyshev: the variance is $np(1-p)=9.9$, and $X\ge25$ means a deviation of 15, so $P\le\dfrac{9.9}{15^2}=0.044$.`,
          String.raw`Chernoff with $\delta=1.5$: $\left(\dfrac{e^{1.5}}{2.5^{2.5}}\right)^{10}=\left(\dfrac{4.4817}{9.8821}\right)^{10}=(0.4535)^{10}=3.7\times10^{-4}$.`,
          String.raw`Exact binomial: $P(X\ge25)=4.2\times10^{-5}$ (Poisson with mean 10 gives $4.7\times10^{-5}$). So Markov is off by a factor of about 10,000, Chebyshev about 1,000, and Chernoff only about 9.`,
          "Each bound uses more structure, and the gain is dramatic: moving from polynomial to exponential tail decay. For capacity planning, the Chernoff bound gives a safe margin for spare servers without simulation, and its exponent shows spare capacity pays off exponentially."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Median of means: turning a weak guarantee into an exponentially strong one",
        question: String.raw`An estimator has variance $\sigma^2$ per run of $m$ samples. Chebyshev says that its error exceeds $2\sigma_m$ with probability at most $1/4$. Show how taking the median of $k$ independent estimates gives failure probability at most $e^{-k/8}$, find $k$ for a failure probability of $10^{-6}$, and compare the sample cost with just using Chebyshev directly.`,
        hint: "The median fails only if at least half of the $k$ estimates fail, which is a binomial tail. Use Hoeffding on the count of failures.",
        answer: [
          String.raw`Each estimate fails (is farther than $2\sigma_m$ from the truth) independently with probability at most $q=1/4$. The median is wrong only if at least $k/2$ estimates fail.`,
          String.raw`Number of failures $F$ has mean at most $k/4$. By Hoeffding $P(F\ge k/2)\le\exp(-2k(1/2-1/4)^2)=e^{-k/8}$.`,
          String.raw`For $10^{-6}$: $k\ge8\ln(10^6)=110.5$, so $k=111$ runs. The exact binomial tail $P(\text{Bin}(111,0.25)\ge56)$ is only $7\times10^{-9}$, so the bound is safe (and conservative).`,
          String.raw`Sample cost: each run needs enough samples for a standard deviation of $t/2$, i.e. $4\sigma^2/t^2$ samples, so total cost $111\times4\sigma^2/t^2=444\,\sigma^2/t^2$. Directly applying Chebyshev for $10^{-6}$ needs $\sigma^2/(n t^2)\le10^{-6}$, i.e. $10^6\,\sigma^2/t^2$ samples, which is 2,250 times larger.`,
          String.raw`The dependence on the confidence level improves from $1/\delta$ to $\log(1/\delta)$ at the price of a constant factor. This trick works with only a finite variance (no light tails needed), which is why it appears in robust mean estimation, heavy-tailed bandits and learning theory.`
        ]
      }
    ]
  },
  "c:minibatch-gradients-as-noisy-estimates": {
    intro: "A gradient lists the derivatives of a loss with respect to its parameters. At fixed parameters, the gradient of an average loss is the average of its per-example gradients. If a minibatch samples examples uniformly, its mean gradient is an unbiased estimate of that full gradient, but can vary between batches.",
    formula: String.raw`g=\frac1N\sum_{i=1}^N g_i,\qquad \hat g=\frac1b\sum_{j=1}^b g_{I_j},\qquad \mathbb E[\hat g]=g,\quad \operatorname{Cov}(\hat g)=\operatorname{Cov}(g_I)/b\quad\text{with replacement}`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Signal-to-noise of a minibatch gradient and the noise scale",
        problem: String.raw`One parameter has true gradient $g=0.5$ and per-example gradients with standard deviation 4. Show that the minibatch gradient is unbiased, compute its standard deviation and the probability that it has the wrong sign for batch sizes 64 and 1,024, and compute the critical batch size scale $B_{\text{noise}}=\operatorname{tr}\Sigma/\|g\|^2$.`,
        steps: [
          String.raw`Unbiasedness: $\hat g=\frac1B\sum_{i}\nabla\ell_i$ with examples drawn uniformly, so $E[\hat g]=\frac1B\cdot B\cdot g=g$. Averaging does not change the mean.`,
          String.raw`Variance: $\operatorname{Var}(\hat g)=\sigma^2/B$ for independent draws, so the standard deviation is $4/\sqrt B$. For $B=64$ it is $0.5$ and for $B=1024$ it is $0.125$.`,
          String.raw`Signal-to-noise ratio $g/\text{sd}$: $0.5/0.5=1$ at $B=64$ and $0.5/0.125=4$ at $B=1024$. Quadrupling the signal-to-noise ratio costs 16 times the batch size.`,
          String.raw`Wrong-sign probability (normal approximation): $P(\hat g<0)=\Phi(-g/\text{sd})=\Phi(-1)=0.159$ for $B=64$ and $\Phi(-4)=3.2\times10^{-5}$ for $B=1024$. At $B=64$ about one step in six points the wrong way along this coordinate.`,
          String.raw`The noise scale $B_{\text{noise}}=\sigma^2/g^2=16/0.25=64$ is the batch size at which noise equals signal. Below it, doubling the batch nearly halves the steps needed. Well above it, larger batches mostly waste compute.`
        ],
        result: String.raw`The minibatch gradient has mean 0.5 and standard deviation $4/\sqrt B$: 0.5 at $B=64$ (wrong sign 15.9% of the time) and 0.125 at $B=1024$ (wrong sign 0.003%). The noise scale of 64 marks where noise equals signal. Gradient noise falls only like $1/\sqrt B$, which is why diminishing returns set in quickly.`
      },
      {
        tag: "Real world · distributed training",
        title: "Choosing a global batch size for a large GPU cluster",
        problem: String.raw`A training run has gradient noise $\operatorname{tr}\Sigma=256$ (sum of per-example gradient variances over all coordinates) and $\|g\|^2=0.5$ early in training. Compute the noise scale, the gradient noise variance at batch sizes 128 and 4,096, and the relative number of steps and samples needed at batch sizes 128, 512, 2,048 and 8,192.`,
        steps: [
          String.raw`Noise scale: $B_{\text{noise}}=\operatorname{tr}\Sigma/\|g\|^2=256/0.5=512$. This estimates the largest batch that still gives nearly linear speedup.`,
          String.raw`Total gradient noise variance is $\operatorname{tr}\Sigma/B$: $256/128=2.0$ at $B=128$ and $256/4096=0.0625$ at $B=4096$, compared with $\|g\|^2=0.5$. At 128 the noise is 4 times the signal energy, while at 4096 it is 8 times smaller than it.`,
          String.raw`An empirical model of large-batch training says that the number of steps needed is $S=S_{\min}(1+B_{\text{noise}}/B)$ and the samples needed are $E=E_{\min}(1+B/B_{\text{noise}})$. This is a fitted model from the literature, not an exact law.`,
          "Steps relative to the minimum: $B=128$ gives $1+512/128=5$; $B=512$ gives 2; $B=2048$ gives $1.25$; $B=8192$ gives $1.0625$. Samples relative to the minimum: 1.25, 2, 5 and 17.",
          String.raw`The trade-off: moving from 512 to 8,192 cuts steps from 2 to 1.06 (a 1.9 times speedup in wall-clock time) while costing 8.5 times as many samples. A common compromise is a batch of 1 to 4 times $B_{\text{noise}}$. The noise scale grows during training as $\|g\|$ shrinks, so late-stage training can use larger batches. Raise the learning rate roughly in proportion to the batch size (with a warmup) so that the update noise per epoch stays about constant.`
        ],
        result: "The noise scale is 512. Noise variance is 2.0 at $B=128$ and 0.0625 at $B=4096$. Relative steps are 5, 2, 1.25 and 1.06 for batches of 128, 512, 2,048 and 8,192, while samples rise from 1.25 to 17 times the minimum. Batches below the noise scale are compute efficient and above it are time efficient. The choice depends on whether GPUs or wall-clock time are scarcer."
      }
    ],
    takeaway: "Unbiased does not mean each step points downhill. Unequal sampling weights generally require correction if the original full-data gradient remains the target.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Sampling with and without replacement: the finite-population factor",
        question: "A dataset has just three examples with gradients $-1$, $2$ and $5$. A minibatch has 2 examples. Compute the variance of the minibatch mean when sampling with replacement and when sampling without replacement. Derive the general factor.",
        hint: "Enumerate all ordered pairs. The mean gradient is 2 and the population variance (divisor $N$) is 6.",
        answer: [
          String.raw`Population: mean $g=2$, variance $\sigma^2=\frac{(-3)^2+0^2+3^2}{3}=6$.`,
          String.raw`With replacement, the two draws are independent, so the variance of their mean is $\sigma^2/b=6/2=3$.`,
          String.raw`Without replacement, the unordered pairs are $\{-1,2\},\{-1,5\},\{2,5\}$ with means $0.5,2,3.5$, which have variance $\frac{(-1.5)^2+0+1.5^2}{3}=1.5$.`,
          String.raw`The general rule is $\operatorname{Var}=\dfrac{\sigma^2}{b}\cdot\dfrac{N-b}{N-1}$. Here $\frac62\times\frac{3-2}{3-1}=3\times0.5=1.5$, which agrees with the enumeration.`,
          String.raw`Importance: in practice, epoch-based shuffling samples without replacement, so it has slightly lower gradient variance than the iid model predicts. The factor is nearly 1 for $b\ll N$ and equals 0 when $b=N$, because the full-batch gradient is exact.`
        ]
      },
      {
        tag: "Real world · fraud detection",
        title: "Class-balanced sampling and gradient bias",
        question: "A fraud model sees 1% positive examples. For one parameter, the gradient is $-0.1$ on each negative example and $+5$ on each positive. A team oversamples so that the batch is 50% positive. Compute the true full-data gradient, the naive gradient from the balanced batch, and the importance weights that restore an unbiased estimate. Compare the variances.",
        hint: "Full gradient: $0.99(-0.1)+0.01(5)$. In the balanced batch each class has probability 0.5, and weights are (true probability) divided by (sampling probability).",
        answer: [
          String.raw`True gradient: $0.99\times(-0.1)+0.01\times5=-0.099+0.05=-0.049$, so the true gradient is slightly negative and descent moves this parameter upward.`,
          String.raw`Naive balanced estimate: $0.5\times(-0.1)+0.5\times5=2.45$. It has the wrong sign and 50 times the magnitude, so the optimizer would move in the wrong direction on this coordinate.`,
          "Importance weights: negatives $0.99/0.5=1.98$, positives $0.01/0.5=0.02$. Then $0.5(1.98)(-0.1)+0.5(0.02)(5)=-0.099+0.05=-0.049$, which is unbiased.",
          String.raw`Variance of one weighted example: $E[w^2g^2]-g^2=0.5(1.98^2\times0.01)+0.5(0.02^2\times25)-0.0024=0.0196+0.005-0.0024=0.0222$ per example. Uniform sampling gives $0.99(0.01)+0.01(25)-0.0024=0.2575$. Weighted balanced sampling has about 11.6 times lower variance.`,
          "Lesson: resampling changes the target unless weights are applied, but when weights are extreme the variance can explode. Here the weights are moderate and variance falls, because rare positives are seen often. Alternatives are to leave the bias in (and recalibrate the output afterwards) or to cap the weights."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Nonlinear operations break unbiasedness: Adam and gradient clipping",
        question: String.raw`A coordinate has true gradient $0.5$ and minibatch gradient $\hat g\sim\mathcal N(0.5,\ 4/B)$ (per-example standard deviation 4). (a) What is $E[\hat g^2]$ at $B=64$, and what does that mean for an Adam-style normalizer? (b) With clipping at $\pm1$, compare $E[\text{clip}(\hat g)]$ for $B=64$, $B=4$ and $B=1$. Does the clipped gradient remain unbiased?`,
        hint: String.raw`$E[\hat g^2]=g^2+\operatorname{Var}(\hat g)$. For clipping use $E[\text{clip}(\hat g)]=\int\text{clip}(x)\phi$, numerically if needed.`,
        answer: [
          String.raw`(a) $E[\hat g^2]=g^2+\sigma^2/B=0.25+16/64=0.5$. The second-moment estimate of Adam is twice the squared true gradient, so the normalized step $\hat m/\sqrt{\hat v}$ is smaller than in the noise-free case, about $0.5/\sqrt{0.5}=0.71$ rather than 1.`,
          "This means that Adam's effective step size depends on batch size: smaller batches have more noise, a larger denominator and smaller steps. Therefore hyperparameters tuned at one batch size do not transfer without adjustment.",
          String.raw`(b) Numerical integration of clipped normals gives $E[\text{clip}(\hat g)]=0.4585$ at $B=64$ (standard deviation 0.5), $0.1896$ at $B=4$ (standard deviation 2), and $0.0973$ at $B=1$ (standard deviation 4). The true value is 0.5.`,
          String.raw`Clipping is a nonlinear function, so $E[\text{clip}(\hat g)]\ne\text{clip}(E[\hat g])$. It biases the gradient toward zero by 8% at $B=64$ but by 62% at $B=4$ and 81% at $B=1$. Noisy small batches combined with a tight clip threshold systematically shrink the signal.`,
          "Unbiasedness of the minibatch mean does not carry through any nonlinear transformation (clipping, normalization, adaptive scaling, a ratio). The bias is traded for lower variance and stability. Large batches make the bias small, which is why clip thresholds should be re-tuned when batch size changes."
        ]
      }
    ]
  },
  "c:estimators-bias-and-variance": {
    intro: "An estimator is a rule that converts data into a guess for a fixed unknown parameter. Its bias is the difference between its average guess over repeated datasets and the truth. Its variance measures how much the guesses change across datasets. Mean squared error combines both.",
    formula: String.raw`\operatorname{Bias}(\hat\theta)=\mathbb E[\hat\theta]-\theta,\qquad \mathbb E[(\hat\theta-\theta)^2]=\operatorname{Var}(\hat\theta)+\operatorname{Bias}(\hat\theta)^2`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Why divide by n-1, and is the unbiased variance estimator actually the best one?",
        problem: String.raw`You observe $n=5$ independent draws from $\mathcal N(\mu,\sigma^2)$ and form $\hat\sigma^2_d=\frac1d\sum_i(X_i-\bar X)^2$. An interviewer asks: "Show that $d=n$ is biased, then compare $d=n-1$, $d=n$ and $d=n+1$ by mean squared error with $\sigma^2=1$. Which would you ship, and why?"`,
        steps: [
          String.raw`Expand the sum of squares: $\sum_i(X_i-\bar X)^2=\sum_iX_i^2-n\bar X^2$. Using $\mathbb E[X_i^2]=\sigma^2+\mu^2$ and $\mathbb E[\bar X^2]=\sigma^2/n+\mu^2$, the expectation is $n(\sigma^2+\mu^2)-n(\sigma^2/n+\mu^2)=(n-1)\sigma^2$. So $d=n-1$ is unbiased, and $d=n$ has bias $-\sigma^2/n=-0.2$ here.`,
          String.raw`For normal data, $\mathrm{SS}/\sigma^2\sim\chi^2_{n-1}$, which has mean $n-1$ and variance $2(n-1)$. Hence $\hat\sigma^2_d$ has mean $(n-1)\sigma^2/d$ and variance $2(n-1)\sigma^4/d^2$.`,
          String.raw`Add variance and squared bias with $\sigma^2=1$, $n=5$. For $d=4$: $0.5+0=0.5$. For $d=5$: $8/25+0.2^2=0.32+0.04=0.36$. For $d=6$: $8/36+(4/6-1)^2=0.2222+0.1111=0.3333$.`,
          String.raw`In general $$\text{MSE}(d)=\frac{2(n-1)+(n-1-d)^2}{d^2}.$$ Differentiating in $d$ and setting the result to zero gives $d=n+1$. So the MSE-optimal divisor is $n+1$, not $n-1$.`,
          "A simulation with 400,000 datasets gives MSEs of about $0.499$, $0.360$ and $0.334$ for $d=4,5,6$, matching the formulas.",
          String.raw`The gap between the choices is $O(1/n^2)$, so for large $n$ the debate is academic. Unbiasedness still matters when $\hat\sigma^2$ is pooled across many groups, because biases do not average away while variances do.`
        ],
        result: "With $n=5$ the MSEs are $0.50$ (divisor $n-1$), $0.36$ (divisor $n$) and $0.33$ (divisor $n+1$). The unbiased estimator is the worst of the three in MSE, yet it remains the default because it is unbiased for pooling and for downstream formulas such as the t-test. The lesson is that unbiasedness and accuracy are different goals."
      },
      {
        tag: "Real world · fraud detection",
        title: "Estimate how many fake accounts exist from the largest ID you observed",
        problem: String.raw`A trust-and-safety team knows a bot farm created accounts numbered $1,\dots,N$ in order, with $N$ unknown. Analysts sample $k=4$ of them uniformly without replacement and see IDs whose largest is 800. What is the best estimate of $N$, and how much should the team trust it?`,
        steps: [
          String.raw`The obvious estimator is the sample maximum $M$. It can never exceed $N$, so it is biased low. For $k$ draws without replacement, $\mathbb E[M]=k(N+1)/(k+1)$. With $N=1000$ and $k=4$ that is $800.8$ (a simulation of 100,000 samples gives 800.4).`,
          String.raw`Solve for $N$ in terms of $\mathbb E[M]$ to build a correction: $\hat N=\dfrac{k+1}{k}M-1$. Then $\mathbb E[\hat N]=\dfrac{k+1}{k}\cdot\dfrac{k(N+1)}{k+1}-1=N$, so $\hat N$ is unbiased for every $N$.`,
          String.raw`Plug in the data: $\hat N=1.25\times800-1=999$. The raw maximum would have said 800.`,
          String.raw`The uncertainty is large. The variance of $\hat N$ is $\dfrac{(N-k)(N+1)}{k(k+2)}$, which for $N=1000$ is $996\times1001/24\approx41{,}540$, a standard deviation of about 204 (the simulation gives 204).`,
          String.raw`Compare mean squared errors. The maximum has bias $-199.2$ and variance $\approx26{,}590$, so its MSE is about $66{,}300$. The corrected estimator has MSE $\approx41{,}540$. Here the unbiased estimator is also better in MSE, because the bias of the maximum is so large.`
        ],
        result: "Estimate about 1,000 fake accounts, but report it as roughly 1,000 plus or minus 400 (two standard deviations), not as 999. The correction removes a large systematic underestimate. More samples help: the variance falls roughly like $N^2/k^2$."
      }
    ],
    takeaway: "An unbiased estimator need not be accurate on one sample or have lower mean squared error than a biased alternative.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Why the sample standard deviation is biased even though the sample variance is not",
        question: String.raw`For $n=5$ independent normal observations, $s^2$ is unbiased for $\sigma^2$. Is $s=\sqrt{s^2}$ unbiased for $\sigma$? Argue the direction of the bias with an inequality, then compute the size of the bias for $n=5$.`,
        hint: String.raw`Square root is concave. Jensen's inequality compares $\mathbb E[\sqrt{s^2}]$ with $\sqrt{\mathbb E[s^2]}$. For the size, use $(n-1)s^2/\sigma^2\sim\chi^2_{n-1}$.`,
        answer: [
          String.raw`Jensen's inequality for the concave function $\sqrt{\cdot}$ gives $\mathbb E[s]=\mathbb E[\sqrt{s^2}]\le\sqrt{\mathbb E[s^2]}=\sigma$. The inequality is strict because $s^2$ is not constant, so $s$ underestimates $\sigma$ on average.`,
          String.raw`Exactly, $\mathbb E[s]=c_4(n)\,\sigma$ with $c_4(n)=\sqrt{\dfrac{2}{n-1}}\,\dfrac{\Gamma(n/2)}{\Gamma((n-1)/2)}$.`,
          String.raw`For $n=5$, $c_4\approx0.9400$, so $s$ is on average 6% too small. For $n=2$ it is $0.798$, a 20% underestimate. The bias shrinks like $1/(4n)$.`,
          "General point: a nonlinear function of an unbiased estimator is almost never unbiased. Only affine maps preserve unbiasedness. This is also why a confidence interval built from $s$ uses the t distribution rather than the normal one: the t quantile absorbs the extra variability of $s$.",
          "Trap: dividing by $c_4$ makes $s$ unbiased, but it is rarely worth doing. $s/c_4$ has a larger variance, and the MSE-optimal scale factor for $s$ is slightly different again."
        ]
      },
      {
        tag: "Real world · measurement systems",
        title: "Combine two unbiased latency estimates with different precision",
        question: "Two independent teams measure the same p50 latency with unbiased estimators. Team A reports 100 ms with standard error 2 ms. Team B reports 106 ms with standard error 1 ms. A manager proposes averaging them. Find the minimum-variance unbiased linear combination, its value and its standard error, and compare it with the plain average.",
        hint: String.raw`Write the estimate as $w\hat\theta_A+(1-w)\hat\theta_B$ so it stays unbiased for any $w$, then minimize its variance over $w$.`,
        answer: [
          "Any weights summing to 1 keep the combination unbiased. Its variance is $w^2v_A+(1-w)^2v_B$ with $v_A=4$ and $v_B=1$ (the squared standard errors), since the teams are independent.",
          String.raw`Setting the derivative $2wv_A-2(1-w)v_B$ to zero gives $w=\dfrac{v_B}{v_A+v_B}=\dfrac15=0.2$. This is inverse-variance weighting: the weights are proportional to $1/v_A=0.25$ and $1/v_B=1$.`,
          String.raw`The combined estimate is $0.2\times100+0.8\times106=104.8$ ms. Its variance is $\dfrac{1}{1/v_A+1/v_B}=\dfrac1{1.25}=0.8$, a standard error of $0.894$ ms, which is below both inputs.`,
          "The plain average gives 103 ms with variance $(4+1)/4=1.25$, a standard error of $1.118$ ms. It is unbiased but about 25% noisier in standard-error terms than the optimal one, and it lets the weaker team drag the answer.",
          "Caveats: if the two estimates are correlated you need the covariance matrix, with weights proportional to the inverse covariance times a vector of ones. If the weights are themselves estimated from small samples the gain shrinks, and if one team's estimator is biased, inverse-variance weighting happily over-trusts the precise but wrong one."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Shrink a sample mean toward zero and see when it wins",
        question: String.raw`You estimate $\mu$ from $n=4$ draws of $\mathcal N(\mu,\sigma^2)$ with $\sigma=4$. Compare $\bar X$ with the shrunk estimator $c\bar X$. If the true $\mu=2$, find the best $c$ and the resulting MSE. Then explain why this "oracle" estimator cannot be used directly, and whether $c\bar X$ with that $c$ is better for all $\mu$.`,
        hint: String.raw`$\text{MSE}(c\bar X)=c^2\sigma^2/n+(1-c)^2\mu^2$. Minimize over $c$, then evaluate the same $c$ at a different $\mu$.`,
        answer: [
          String.raw`Here $\sigma^2/n=16/4=4$, so $\text{MSE}(\bar X)=4$ for every $\mu$.`,
          String.raw`The shrunk estimator has variance $c^2\cdot4$ and bias $(c-1)\mu$, so $\text{MSE}=4c^2+(1-c)^2\mu^2$. Setting the derivative to zero gives $c^*=\dfrac{\mu^2}{\mu^2+\sigma^2/n}=\dfrac{4}{4+4}=0.5$.`,
          "At $c=0.5$ the MSE is $4(0.25)+0.25(4)=2$, half of the sample mean's. Shrinkage trades some bias for a larger drop in variance.",
          String.raw`The catch: $c^*$ depends on the unknown $\mu$. Now keep $c=0.5$ and let $\mu=6$: the MSE is $4(0.25)+0.25(36)=10>4$. So a fixed shrinkage factor is not uniformly better than $\bar X$.`,
          String.raw`In one dimension no data-driven rule dominates $\bar X$ everywhere. In three or more dimensions the James-Stein estimator does dominate the sample mean for every true mean vector, which is the theoretical root of ridge regression, empirical Bayes and weight decay.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "An unbiased estimator that is absurd: estimating exp(-2 lambda) from one Poisson count",
        question: String.raw`You observe one $X\sim\text{Poisson}(\lambda)$ and want $\theta=e^{-2\lambda}$. Show that $T(X)=(-1)^X$ is unbiased. Compare it with the plug-in estimator $e^{-2X}$ in bias and MSE at $\lambda=3$, and say what this teaches about unbiasedness.`,
        hint: String.raw`$\mathbb E[(-1)^X]=\sum_k e^{-\lambda}(-\lambda)^k/k!$ is an exponential series. For the plug-in, $\mathbb E[e^{-2X}]$ is the Poisson moment generating function at $-2$.`,
        answer: [
          String.raw`$\mathbb E[(-1)^X]=e^{-\lambda}\sum_{k\ge0}\dfrac{(-\lambda)^k}{k!}=e^{-\lambda}e^{-\lambda}=e^{-2\lambda}$. So $T$ is unbiased for every $\lambda>0$.`,
          String.raw`But $T$ takes only the values $+1$ and $-1$, while $\theta\in(0,1)$. At $\lambda=3$, $\theta\approx0.00248$ and $T^2=1$ always, so $\text{MSE}=\mathbb E[(T-\theta)^2]\approx1-\theta^2\approx1.000$. It is wildly noisy and can even be negative.`,
          String.raw`The plug-in $e^{-2X}$ lies in $(0,1]$. Its mean is $\exp(\lambda(e^{-2}-1))\approx0.0747$, so it is biased by about $+0.0722$ (it overshoots 0.0025 by 30 times). Even so its MSE is $\approx0.052$, about 19 times smaller than the unbiased estimator's.`,
          String.raw`The two MSEs at other rates: at $\lambda=1$, $0.982$ against $0.279$; at $\lambda=0.5$, $0.865$ against $0.270$. The unbiased estimator never wins.`,
          "Lesson: unbiasedness is an average property over repeated experiments and says nothing about how bad any single estimate can be. In an interview, say that the Rao-Blackwell and Cramer-Rao theory concerns unbiased estimators, but the quantity you ultimately care about is MSE or a decision loss."
        ]
      }
    ]
  },
  "c:likelihood-versus-probability": {
    intro: "Probability treats the model parameter as fixed and asks what data it might produce. Likelihood holds the observed data fixed and compares how well different parameter values predict it. The same mathematical expression may serve both roles, but likelihood need not sum or integrate to one over parameters.",
    formula: String.raw`L(\theta;x)=p_\theta(x),\qquad \ell(\theta;x)=\log L(\theta;x)=\sum_i\log p_\theta(x_i)\quad\text{for independent observations}`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Likelihood of a coin's bias after 7 heads in 10 flips, and why it is not a probability over p",
        problem: "You flip a coin 10 times and get 7 heads. An interviewer asks: \"How much better supported is $p=0.7$ than $p=0.5$? Is $L(p)$ a probability distribution over $p$? Does it matter whether you recorded the flip order or only the head count?\"",
        steps: [
          String.raw`Write the likelihood with the data fixed: $L(p)=\binom{10}{7}p^7(1-p)^3$. At $p=0.7$ it is $120\times0.7^7\times0.3^3=0.2668$. At $p=0.5$ it is $120/1024=0.1172$.`,
          String.raw`Only ratios of likelihood are meaningful: $L(0.7)/L(0.5)=2.277$. The data are about 2.3 times more probable under $p=0.7$ than under a fair coin. Against $p=0.3$ the ratio is $0.2668/0.0090\approx29.6$.`,
          String.raw`Check normalization. As a function of the data with $p$ fixed, $L$ sums to 1 over $k=0,\dots,10$. As a function of $p$, $$\int_0^1\binom{10}{7}p^7(1-p)^3\,dp=120\cdot\frac{7!\,3!}{11!}=\frac1{11}\approx0.0909.$$ So $L$ does not integrate to 1 over $p$, and the area has no meaning.`,
          String.raw`The maximizer follows from $\ell(p)=7\ln p+3\ln(1-p)$: $\ell'(p)=7/p-3/(1-p)=0$ gives $\hat p=0.7$.`,
          String.raw`If you recorded the exact sequence instead of the count, the likelihood is $p^7(1-p)^3$ without the factor 120. The shape is identical, and every ratio is unchanged: $0.7^7\,0.3^3/0.5^{10}=0.002224/0.000977=2.277$.`
        ],
        result: "The data favor $p=0.7$ over $p=0.5$ by a likelihood ratio of about 2.28, which is weak evidence (many analysts call ratios under about 8 weak). The area under $L(p)$ is $1/11$, so $L$ cannot be read as \"the probability that $p$ equals something\". A posterior needs a prior as well. Constants that do not depend on $p$, such as the binomial coefficient, drop out of all comparisons."
      },
      {
        tag: "Real world · site reliability",
        title: "How well does two weeks of outage data pin down the incident rate?",
        problem: String.raw`A service had 3 outages in 14 days. Assuming outages follow a Poisson process with rate $\lambda$ per day, the SRE lead asks what rates the data support, and whether the data can distinguish the current rate from the target of at most 0.1 outages per day.`,
        steps: [
          String.raw`The likelihood is $L(\lambda)\propto\lambda^3e^{-14\lambda}$. Setting the log-derivative $3/\lambda-14=0$ gives $\hat\lambda=3/14=0.214$ per day.`,
          String.raw`Use the relative likelihood $R(\lambda)=L(\lambda)/L(\hat\lambda)$. With $\mu=14\lambda$ and $k=3$, $R=(\mu/3)^3e^{3-\mu}$. This is a pure ratio, free of the data-independent constants.`,
          String.raw`A standard likelihood interval keeps all $\lambda$ with $R\ge e^{-1.921}\approx0.147$ (this corresponds to a 95% interval under the usual chi-square approximation). Solving numerically gives $\mu\in[0.746,\,7.78]$, so $\lambda\in[0.053,\,0.556]$ per day.`,
          String.raw`For comparison, the exact Garwood interval from chi-square quantiles is $\mu\in[0.619,\,8.767]$, that is $\lambda\in[0.044,\,0.626]$. The likelihood interval is a bit tighter and asymmetric, which is correct for a rate with so few events.`,
          String.raw`Evaluate the target: $\lambda=0.1$ means $\mu=1.4$, so $R=(1.4/3)^3e^{1.6}=0.1016\times4.953\approx0.50$. A rate of 0.5 per day has $R=(7/3)^3e^{-4}\approx0.23$. Both are well inside the interval.`
        ],
        result: String.raw`The best estimate is 0.21 outages per day, but the support runs from about 0.05 to 0.56 per day. The target rate of 0.1 is only half as well supported as the MLE, and a rate of 0.5 is about a quarter as well supported, so fourteen days cannot separate them. Collect more data (the width scales like $1/\sqrt{\text{events}}$) before declaring the reliability target met or missed.`
      }
    ],
    takeaway: "A continuous-data likelihood uses densities, not point probabilities. To assign probabilities to parameter ranges, a Bayesian calculation also needs a prior and normalization.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Can a likelihood exceed 1?",
        question: String.raw`A sensor's error is modeled as $\mathcal N(0,\sigma^2)$ with $\sigma=0.01$. You observe $x=0$. Compute the likelihood contribution of this observation. Is it a probability above 1? How would the answer change if the reading were rounded to the nearest 0.001?`,
        hint: "For a continuous variable the likelihood contribution is a density, which has units of 1 over the units of x.",
        answer: [
          String.raw`The density at 0 is $\dfrac1{\sigma\sqrt{2\pi}}=\dfrac1{0.01\times2.5066}\approx39.89$. A likelihood above 1 is fine because it is a density, not a probability.`,
          String.raw`Probability of an interval is density times width: the chance of a reading within $\pm0.0005$ of 0 is about $39.89\times0.001=0.0399$, and the exact value $2\Phi(0.05)-1=0.0399$ agrees.`,
          "If readings are recorded rounded to 0.001, the data are discrete, and the likelihood is this interval probability, at most 1. Both views give the same ratios between parameter values because the width $0.001$ is a constant that cancels.",
          "Trap: comparing likelihoods across different units or measurement precisions is meaningless. A log-likelihood of $+3.69$ in meters is $-3.22$ per observation if you switch to millimeters. Compare models only on identical data representations."
        ]
      },
      {
        tag: "Real world · LLM evaluation",
        title: "Why language-model code sums log-probabilities, and what perplexity means",
        question: "A language model assigns each of 1,000 tokens an average probability of about 0.01 (geometric mean). Explain what happens if you multiply the 1,000 probabilities in float64. Compute the log-likelihood, the per-token loss and the perplexity.",
        hint: String.raw`$0.01^{1000}=10^{-2000}$. The smallest positive float64 is about $5\times10^{-324}$. Perplexity is $\exp$ of the average negative log-likelihood.`,
        answer: [
          String.raw`$0.01^{1000}=10^{-2000}$, far below the smallest positive float64 ($\approx4.9\times10^{-324}$). The product underflows to 0 after about 160 tokens (since $0.01^{161}\approx10^{-322}$), and $\log 0=-\infty$ would make every comparison meaningless.`,
          String.raw`The fix is to add logs: $\ell=1000\ln0.01=-4605.2$. This is perfectly representable and keeps all the information.`,
          String.raw`The per-token negative log-likelihood is $4.605$ nats. Perplexity is $\exp(4.605)=100$: the model is as uncertain as a uniform choice among 100 tokens at each step.`,
          String.raw`Trap: perplexity uses the geometric mean of the token probabilities, not the arithmetic mean. A model that gives probability 0.9 to 99 tokens and $10^{-6}$ to one token has an arithmetic mean near 0.89 but a perplexity of $\exp((99\times0.105+13.8)/100)=1.27$, against $\exp(0.105)=1.11$ for a model that gives 0.9 to all 100 tokens. A single catastrophic token dominates the log.`,
          "Same idea elsewhere: HMM forward passes, naive Bayes with thousands of features and mixture densities all work in log space, with the log-sum-exp trick for sums of probabilities."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "Same data, same likelihood, different p-values: the stopping-rule puzzle",
        question: "Experimenter 1 plans exactly 10 flips and sees 7 heads. Experimenter 2 flips until the 3rd tail and happens to see 7 heads first (also 10 flips, ending in a tail). Test $H_0:p=0.5$ against $p>0.5$. Show that the likelihoods are proportional, compute both p-values, and say what this implies.",
        hint: String.raw`Binomial pmf: $\binom{10}{7}p^7(1-p)^3$. Negative binomial: the last flip is a tail, so the first 9 flips hold 7 heads and 2 tails. For the tail probability, "at least 7 heads before the 3rd tail" means at most 2 tails in the first 9 flips.`,
        answer: [
          String.raw`Binomial likelihood: $\binom{10}{7}p^7(1-p)^3=120\,p^7(1-p)^3$. Negative binomial likelihood: $\binom{9}{2}p^7(1-p)^2\cdot(1-p)=36\,p^7(1-p)^3$. The ratio is the constant $120/36=10/3$, so both give the same MLE $0.7$ and the same likelihood ratios.`,
          String.raw`Experimenter 1: $P(X\ge7\mid n=10)=(120+45+10+1)/1024=176/1024=0.172$.`,
          "Experimenter 2: at least 7 heads before the 3rd tail means at most 2 tails among the first 9 flips: $(1+9+36)/512=46/512=0.0898$.",
          String.raw`At $\alpha=0.10$ only experimenter 2 rejects, even though the observed flips are identical. The p-value depends on the sampling plan, which defines what "more extreme" means.`,
          "Implication: likelihood-based and Bayesian answers ignore the stopping rule, so they are the same for both, while frequentist p-values do not. This is the cleanest argument for why peeking and optional stopping inflate false positives under a fixed-sample test, and why sequential tests need their own boundaries."
        ]
      }
    ]
  },
  "c:maximum-likelihood-estimation": {
    intro: "Maximum likelihood estimation (MLE) chooses the parameter giving the largest likelihood of the observed data. Taking a natural log preserves the maximizing value and makes independent contributions additive. If you differentiate, examine boundaries as well as interior stationary points.",
    formula: String.raw`\hat\theta_{\rm ML}=\arg\max_\theta\ell(\theta),\qquad \ell(p)=k\log p+(n-k)\log(1-p),\qquad \hat p_{\rm ML}=k/n`,
    visual: {kind:"plot",x:"Success probability p",y:"Likelihood of the observed order",series:[{label:"One success and two failures",points:[[0,0],[0.1,0.081],[0.2,0.128],[0.3333333333333333,0.14814814814814814],[0.5,0.125],[0.7,0.063],[0.9,0.009],[1,0]]}],caption:"The observed sample has its highest likelihood at p = 1/3."},
    examples: [
      {
        tag: "Interview · data science",
        title: "Derive the Gaussian MLE and see why it divides by n",
        problem: String.raw`Given the data $2,4,4,4,5,5,7,9$ assumed iid $\mathcal N(\mu,\sigma^2)$, derive the maximum likelihood estimates of $\mu$ and $\sigma^2$ and compute them. An interviewer then asks: "Is $\hat\sigma^2_{\text{ML}}$ unbiased, and what is the MLE of $\sigma$?"`,
        steps: [
          String.raw`The log-likelihood is $$\ell(\mu,\sigma^2)=-\frac n2\ln(2\pi\sigma^2)-\frac1{2\sigma^2}\sum_i(x_i-\mu)^2.$$`,
          String.raw`Differentiate in $\mu$: $\frac1{\sigma^2}\sum_i(x_i-\mu)=0$, which gives $\hat\mu=\bar x$ whatever $\sigma^2$ is. Here $\bar x=40/8=5$.`,
          String.raw`Differentiate in $\sigma^2$: $-\dfrac n{2\sigma^2}+\dfrac{\text{SS}}{2\sigma^4}=0$, so $\hat\sigma^2=\text{SS}/n$ where $\text{SS}=\sum(x_i-\bar x)^2=9+1+1+1+0+0+4+16=32$. Hence $\hat\sigma^2=32/8=4$.`,
          String.raw`This is a maximum, not a minimum: $\ell\to-\infty$ both as $\sigma^2\to0$ (the $-\text{SS}/2\sigma^2$ term) and as $\sigma^2\to\infty$ (the $-\frac n2\ln\sigma^2$ term), so the single stationary point must be the global maximum. The maximized value is $-\frac n2(\ln(2\pi\cdot4)+1)\approx-16.90$.`,
          String.raw`Bias: $\mathbb E[\text{SS}]=(n-1)\sigma^2$, so $\mathbb E[\hat\sigma^2_{\text{ML}}]=\frac{n-1}n\sigma^2=0.875\,\sigma^2$. The unbiased fix is $\text{SS}/(n-1)=32/7=4.571$. By the invariance property of the MLE, $\hat\sigma=\sqrt4=2$.`,
          String.raw`Why the bias exists: for any trial mean $m$, $\sum(x_i-m)^2=\text{SS}+n(\bar x-m)^2$. If the true mean were $\mu=4$, the spread around it would be $32+8\times1=40$, larger than the spread around $\bar x$. Because $\bar x$ is fitted to the same data it always sits closer to the points than the true $\mu$, which makes the plug-in variance too small by a factor $(n-1)/n$.`
        ],
        result: String.raw`$\hat\mu=5$, $\hat\sigma^2=4$ (the unbiased version is $4.571$), and $\hat\sigma=2$. The MLE is slightly biased in small samples because it measures spread around the fitted mean $\bar x$, which sits closer to the data than the true $\mu$. The bias vanishes as $n\to\infty$, and MLEs are generally consistent and asymptotically efficient even when biased.`
      },
      {
        tag: "Real world · server reliability",
        title: "Estimate mean time to failure when most servers have not failed yet",
        problem: "A fleet of 10 servers is monitored for 100 hours. Five fail, at times summing to 240 hours. The other five are still running at hour 100 (right-censored). Assume exponential lifetimes. An analyst reports \"mean time to failure is 48 hours\" by averaging the five observed failure times. Find the correct MLE and its uncertainty.",
        steps: [
          String.raw`A failure at time $t$ contributes the density $\lambda e^{-\lambda t}$. A server surviving to 100 hours contributes the survival probability $e^{-100\lambda}$, because all we know is that its lifetime exceeds 100.`,
          String.raw`Multiply: $L(\lambda)=\lambda^5e^{-\lambda(240+5\times100)}=\lambda^5e^{-740\lambda}$. The exponent holds the total exposure time of 740 server-hours.`,
          String.raw`Set $\ell'(\lambda)=5/\lambda-740=0$ to get $\hat\lambda=5/740=0.00676$ per hour. In general the MLE is (number of failures) divided by (total exposure). The estimated mean life is $1/\hat\lambda=148$ hours.`,
          String.raw`The analyst's 48 hours uses only failures and throws away the survivors, which are the most informative servers. It implies $\lambda=0.0208$, about 3.1 times too high.`,
          String.raw`Uncertainty: the Fisher information for $d$ failures is $d/\lambda^2$, so $\text{SE}(\hat\lambda)=\hat\lambda/\sqrt d=0.00676/\sqrt5=0.00302$. A log-scale 95% interval is $\hat\lambda\,e^{\pm1.96/\sqrt5}=[0.00281,\,0.0162]$, i.e. a mean life between 62 and 356 hours.`
        ],
        result: "The MLE of the failure rate is $0.00676$ per hour (mean time to failure of 148 hours), and the data are consistent with anything from about 62 to 356 hours because only five failures were observed. Ignoring censoring biases lifetimes downward by a factor above 3. The same censored-likelihood idea underlies survival analysis for churn, time to purchase and hardware lifetimes."
      }
    ],
    takeaway: "An MLE summarizes the best fit within a model. It can lie on a boundary and does not by itself measure uncertainty.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "MLE when calculus fails: the uniform distribution on (0, theta)",
        question: String.raw`Given $X_1,\dots,X_n$ iid $\text{Uniform}(0,\theta)$, find the MLE of $\theta$. Why does setting the derivative to zero fail? For $n=5$, compute its bias and MSE (in units of $\theta^2$), and compare with the bias-corrected $\frac{n+1}n\max_iX_i$.`,
        hint: String.raw`The likelihood is $\theta^{-n}\mathbf 1\{\theta\ge\max_iX_i\}$. Plot it. For the moments use $\mathbb E[M]=\frac n{n+1}\theta$ for the maximum $M$.`,
        answer: [
          String.raw`$L(\theta)=\theta^{-n}$ for $\theta\ge M=\max X_i$ and $0$ otherwise. On $\theta\ge M$ the function is strictly decreasing, so $\ell'$ never vanishes. The maximum sits on the boundary of the support: $\hat\theta=M$.`,
          String.raw`The bias is $\mathbb E[M]-\theta=-\theta/(n+1)=-\theta/6$ for $n=5$. The MLE always underestimates because the maximum of the sample cannot exceed $\theta$.`,
          String.raw`$\text{Var}(M)=\dfrac{n\theta^2}{(n+1)^2(n+2)}$. For $n=5$ the MSE of $M$ is $\dfrac{5}{36\cdot7}+\dfrac1{36}=\dfrac{2}{42}=0.0476\,\theta^2$ (simulation: 0.0475).`,
          String.raw`The corrected estimator $\frac65M$ has MSE $\dfrac{\theta^2}{n(n+2)}=\dfrac1{35}=0.0286\,\theta^2$, so it is better in both bias and MSE.`,
          "Takeaway: both errors shrink like $1/n^2$, faster than the usual $1/n$, because the regularity conditions for the standard asymptotics fail when the support depends on the parameter. Always inspect the shape of the likelihood, not just its derivative."
        ]
      },
      {
        tag: "Real world · latency monitoring",
        title: "Robust latency modeling: the Laplace MLE is the median",
        question: String.raw`Five request latencies (ms) are $12,15,11,90,14$. Compare the Gaussian MLE of location and scale with the Laplace MLE (density $\frac1{2b}e^{-|x-m|/b}$). Which location would you put on a dashboard, and what loss function does each model correspond to?`,
        hint: String.raw`Gaussian: minimize squared deviations. Laplace: the negative log-likelihood contains $\sum|x_i-m|$, minimized by a median. Then optimize $b$.`,
        answer: [
          String.raw`Gaussian MLE: $\hat\mu=\bar x=28.4$ and $\hat\sigma=30.8$ (dividing by $n$). One outlier of 90 pulls the mean to a value that none of the typical requests (11 to 15 ms) resemble.`,
          String.raw`Laplace: $-\ell(m,b)=n\ln(2b)+\frac1b\sum|x_i-m|$. For any $b$ this is minimized in $m$ by the sample median, so $\hat m=14$ ms.`,
          String.raw`Plugging back, $b$ minimizes $n\ln(2b)+S/b$ with $S=\sum|x_i-14|=2+1+3+76+0=82$, so $\hat b=S/n=16.4$ ms.`,
          "Latency dashboards should show the median or a high quantile, which matches the Laplace view: the Gaussian MLE corresponds to squared loss (outliers have quadratically large influence), and the Laplace MLE corresponds to absolute loss (bounded influence).",
          "Caveat: the median ignores the tail, and tail latency is exactly what hurts users, so report p50 together with p95 and p99. Robustness is a choice about what question you are asking, not a free lunch."
        ]
      },
      {
        tag: "Real world · ML engineering",
        title: "Logistic regression with perfectly separable data has no MLE",
        question: String.raw`A one-feature logistic model $P(y=1\mid x)=\sigma(wx)$ is fit to $x=-2,-1,1,2$ with labels $0,0,1,1$. Compute the likelihood for $w=1,5,10$. Does an MLE exist? What happens to a gradient-based solver, and what are the standard fixes?`,
        hint: "Every point is correctly classified for any $w>0$, and larger $w$ makes each predicted probability closer to the right label.",
        answer: [
          String.raw`The likelihood is $\prod_i\sigma(w|x_i|)$ here. At $w=1$ it is $0.4146$; at $w=2$, $0.7481$; at $w=5$, $0.9866$; at $w=10$, $0.99991$.`,
          String.raw`The likelihood increases monotonically toward 1 as $w\to\infty$ but never reaches it. The supremum is not attained, so no finite MLE exists.`,
          "A gradient solver keeps increasing $w$ with ever smaller gradient and either stops at the iteration cap with a huge coefficient or raises a convergence warning. Standard errors computed from the Hessian become nonsense, since the curvature goes to 0.",
          "Fixes: add an L2 penalty (the MAP estimate under a Gaussian prior, which makes the objective strictly convex with a finite minimizer), use Firth's bias-reduced logistic regression, collect more data, or drop the offending feature.",
          "Why it matters in practice: perfect separation often signals label leakage (a feature that encodes the target). Exploding coefficients are a diagnostic, not just a numerical nuisance."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When the maximum of the likelihood is infinity: Gaussian mixtures",
        question: String.raw`Fit a two-component mixture $\tfrac12\mathcal N(\mu_1,\sigma^2)+\tfrac12\mathcal N(1,1)$ to data $-1,0,1,3$ by choosing $\mu_1=0$ and shrinking $\sigma$. Compute the log-likelihood for $\sigma=1,0.1,0.01,0.001,10^{-6}$ and explain what it implies for maximum likelihood on mixtures.`,
        hint: String.raw`The point $x=0$ sits exactly at the center of component 1, so its density contribution is $\frac12\cdot\frac1{\sigma\sqrt{2\pi}}$. Check what the other three points contribute as $\sigma\to0$.`,
        answer: [
          String.raw`For $\sigma=1,0.1,0.01,0.001,10^{-6}$ the log-likelihoods are $-7.72,\,-8.09,\,-5.84,\,-3.54$ and $+3.37$.`,
          String.raw`As $\sigma\to0$ the point $x=0$ contributes $\ln\!\big(\tfrac12\cdot\tfrac1{\sigma\sqrt{2\pi}}+\text{const}\big)\to+\infty$. The other three points are covered by component 2, so their terms stay bounded and finite.`,
          String.raw`So $\sup\ell=+\infty$: the global MLE does not exist, and the degenerate "solution" puts a spike on one data point. This is a property of mixture likelihoods, not a bug in an optimizer.`,
          "In practice you look for a good local maximum: bound the variances below (scikit-learn's reg_covar adds a floor to every covariance), put an inverse-Wishart or inverse-gamma prior on the variances (MAP), or require at least a minimum number of points per component.",
          "Interview point: a single Gaussian has a well-behaved MLE because every term shares one variance. Mixtures break this, and it is one reason why EM must be initialized carefully and monitored for collapsing components."
        ]
      }
    ]
  },
  "c:least-squares-as-gaussian-maximum-likelihood": {
    intro: "Suppose a model predicts the mean of each response and the observed responses differ from those means by independent Gaussian errors with a common fixed variance. Each log density contains a negative squared residual. Maximizing the joint likelihood over the mean model therefore minimizes the sum of squared residuals.",
    formula: String.raw`Y_i=f_\theta(x_i)+\varepsilon_i,\quad \varepsilon_i\sim\mathcal N(0,\sigma^2),\qquad -\ell(\theta)=\text{constant}+\frac1{2\sigma^2}\sum_i(y_i-f_\theta(x_i))^2`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Derive least squares from Gaussian noise, then estimate the noise variance and slope uncertainty",
        problem: String.raw`Five points $(x,y)$: $(1,2.1),(2,2.9),(3,4.2),(4,4.8),(5,6.0)$. Assume $y_i=\beta_0+\beta_1x_i+\varepsilon_i$ with iid $\varepsilon_i\sim\mathcal N(0,\sigma^2)$. Show that the MLE of $(\beta_0,\beta_1)$ is least squares, find it, and give the MLE and the unbiased estimate of $\sigma^2$ plus a 95% interval for the slope.`,
        steps: [
          String.raw`The negative log-likelihood is $$-\ell=\frac n2\ln(2\pi\sigma^2)+\frac1{2\sigma^2}\,\text{RSS}(\beta),\qquad \text{RSS}(\beta)=\sum_i(y_i-\beta_0-\beta_1x_i)^2.$$ The coefficients appear only through RSS, and $\sigma^2>0$ just rescales it, so the minimizer of $-\ell$ over $\beta$ is the least-squares fit for every value of $\sigma^2$.`,
          String.raw`Compute the fit. $\bar x=3$, $\bar y=20/5=4.0$, $S_{xx}=\sum(x_i-3)^2=10$ and $S_{xy}=(-2)(-1.9)+(-1)(-1.1)+0+(1)(0.8)+(2)(2.0)=9.7$. Then $\hat\beta_1=S_{xy}/S_{xx}=0.97$ and $\hat\beta_0=4-0.97\times3=1.09$.`,
          String.raw`Residuals are $0.04,\,-0.13,\,0.20,\,-0.17,\,0.06$. They sum to 0, as the normal equations require when an intercept is included. $\text{RSS}=0.0016+0.0169+0.0400+0.0289+0.0036=0.091$.`,
          String.raw`Maximize over $\sigma^2$ next: $\partial(-\ell)/\partial\sigma^2=0$ gives $\hat\sigma^2_{\text{ML}}=\text{RSS}/n=0.0182$. This is biased low because two parameters were fitted. The unbiased estimate divides by $n-p=3$: $s^2=0.091/3=0.0303$, so $s=0.174$.`,
          String.raw`The slope's standard error is $s/\sqrt{S_{xx}}=0.174/\sqrt{10}=0.0551$. With 3 degrees of freedom the t critical value is $3.182$, so the 95% interval is $0.97\pm0.175=[0.795,\,1.145]$. Using 1.96 here would give an interval about 40% too narrow.`
        ],
        result: String.raw`The fitted line is $\hat y=1.09+0.97x$ with $\hat\sigma^2_{\text{ML}}=0.0182$ and $s^2=0.0303$. Minimizing squared error is exactly maximum likelihood under iid Gaussian noise with constant variance. The slope is estimated as $0.97\pm0.055$ (95% interval $0.80$ to $1.15$). Use $n-p$ for inference and note that the Gaussian assumption is what justifies the t interval.`
      },
      {
        tag: "Real world · delivery ETA",
        title: "One GPS glitch wrecks a least-squares ETA model; what likelihood would be better?",
        problem: "A delivery team fits trip minutes $y$ against distance $x$ (km) for 8 trips: $(1,10),(2,13),(3,15),(4,18),(5,20),(6,23),(7,25),(8,70)$. The last trip was a GPS glitch. Compare ordinary least squares with a Laplace-noise fit (least absolute deviations) and a Huber fit, and report each model's ETA for a 4 km trip.",
        steps: [
          "Least squares is the MLE under Gaussian noise, whose log-density is quadratic in the residual. A residual of 40 minutes costs 1,600 units of squared error against less than 4 for any ordinary trip, so one point dominates the objective.",
          String.raw`OLS gives $\hat y=-2.86+6.02x$. The slope is 2.4 times the slope of 2.5 min/km that the seven clean trips give (fit $7.71+2.5x$), and the intercept is negative, which no delivery can have. The OLS ETA for 4 km is $-2.86+24.10=21.2$ minutes, against $17.7$ from the clean fit.`,
          String.raw`Laplace noise has a log-density proportional to $-|\text{residual}|/b$, so its MLE minimizes the sum of absolute deviations. A brute-force search over lines through two points gives $\hat y=7.4+2.6x$ with total absolute error 43.6 (the line passes through $(1,10)$ and $(6,23)$). The 4 km ETA is $17.8$ minutes.`,
          "The Huber loss is quadratic for small residuals and linear beyond a threshold ($c=3$ minutes here), so it is a compromise between the Gaussian and Laplace models. Its fit is $6.43+2.93x$, giving $18.1$ minutes at 4 km.",
          String.raw`Sanity check: the clean line predicts $7.71+2.5\times8=27.7$ minutes at 8 km, so the glitch residual is $70-27.7=42.3$ minutes. That is the size of the outlier the robust methods must absorb.`
        ],
        result: "OLS predicts 21.2 minutes for a 4 km trip, while the robust fits predict 17.8 (Laplace) and 18.1 (Huber), within half a minute of the clean-data answer of 17.7. The Gaussian likelihood is the wrong model for data with occasional corrupted records. The first fix is to investigate and filter the glitch. Robust losses or a heavy-tailed likelihood (Student-t) are the second line of defense."
      }
    ],
    takeaway: "If independent Gaussian noise variances differ and are known, each squared residual gets weight equal to the inverse variance.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Noise that grows with the signal: derive the MLE as weighted least squares",
        question: String.raw`In a regression through the origin $y_i=\beta x_i+\varepsilon_i$, the noise has standard deviation proportional to $x_i$: $\varepsilon_i\sim\mathcal N(0,\sigma^2x_i^2)$. Derive the MLE of $\beta$. For $x=(1,2,4)$ and $y=(1.2,1.8,5.2)$ compute it, compare it with OLS, and compare the sampling variances in units of $\sigma^2$.`,
        hint: String.raw`Write the negative log-likelihood and divide each squared residual by $\sigma^2x_i^2$. Notice what $(y_i-\beta x_i)/x_i$ looks like.`,
        answer: [
          String.raw`The negative log-likelihood has the term $\sum_i\dfrac{(y_i-\beta x_i)^2}{2\sigma^2x_i^2}=\dfrac1{2\sigma^2}\sum_i\Big(\dfrac{y_i}{x_i}-\beta\Big)^2$. The $\ln(x_i)$ terms do not involve $\beta$.`,
          String.raw`So the MLE is the plain average of the ratios, $\hat\beta=\frac1n\sum_iy_i/x_i$. This is weighted least squares with weights $1/x_i^2$, which down-weights the noisy large-$x$ points.`,
          String.raw`Numbers: the ratios are $1.2,\,0.9,\,1.3$, so $\hat\beta_{\text{WLS}}=1.133$. OLS gives $\sum x_iy_i/\sum x_i^2=25.6/21=1.219$, pulled up by the large point $(4,5.2)$.`,
          String.raw`Variances: the weighted estimator has $\text{Var}=\sigma^2/n=0.333\,\sigma^2$. OLS has $\text{Var}=\sigma^2\sum x_i^4/(\sum x_i^2)^2=273/441\,\sigma^2=0.619\,\sigma^2$. Ignoring heteroscedasticity costs 1.86 times the variance.`,
          "Trap: OLS stays unbiased and consistent under heteroscedasticity, so point estimates are not wrong, only inefficient. The danger is the default standard error, which assumes constant variance and is invalid. Use robust (sandwich) standard errors or model the variance."
        ]
      },
      {
        tag: "Real world · revenue forecasting",
        title: "Predicting revenue with a model fit in log space: the retransformation bias",
        question: String.raw`A team fits least squares to $\ln(\text{revenue})$ and gets residual standard deviation $s=1.0$. To forecast total revenue they exponentiate each prediction and sum. By what factor is the total off, and why? What changes if $s=0.5$?`,
        hint: String.raw`If $\ln R\sim\mathcal N(m,s^2)$, then $\exp(m)$ is the median of $R$. The mean of a lognormal is $\exp(m+s^2/2)$.`,
        answer: [
          String.raw`Least squares on $\ln R$ is the Gaussian MLE for the log, so each fitted value estimates the conditional mean of $\ln R$, which is $m$. By monotonicity, $e^{m}$ is the conditional median of $R$, not its mean.`,
          String.raw`For a lognormal, $\mathbb E[R]=e^{m+s^2/2}$. With $s=1$ the mean is $e^{0.5}=1.649$ times the median, so summing exponentiated predictions underestimates total revenue by a factor of $1/1.649$, that is by 39%.`,
          "For $s=0.5$ the factor is $e^{0.125}=1.133$, a 12% underestimate. For $s=1.2$ it is $2.05$. Revenue data are usually heavy-tailed, so the correction is often large.",
          String.raw`Fixes: multiply by $e^{s^2/2}$ if the log errors are truly normal and homoscedastic, or use Duan's smearing estimator $\frac1n\sum_ie^{\hat\varepsilon_i}$, which does not assume normality. Alternatively fit a model for the mean directly (a Gamma or Tweedie GLM with a log link).`,
          "Trap: the median forecast is the right target for some questions (a typical customer) and the wrong one for others (budgeting, total revenue). State which functional of the distribution the model is predicting."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "From residual sum of squares to model comparison: likelihood ratio, F, AIC and BIC",
        question: String.raw`On $n=50$ points, model A (3 parameters) has $\text{RSS}=120$ and the larger nested model B (5 parameters) has $\text{RSS}=100$. Gaussian errors. Use the maximized Gaussian likelihood to compute the likelihood-ratio statistic and its p-value, the exact F test, and AIC and BIC. Do they agree?`,
        hint: String.raw`At the MLE $\hat\sigma^2=\text{RSS}/n$, so $\ell_{\max}=-\frac n2(\ln(2\pi\,\text{RSS}/n)+1)$. Then compare $2(\ell_B-\ell_A)$ with a chi-square distribution.`,
        answer: [
          String.raw`The maximized log-likelihood is $\ell_{\max}=-\frac n2\big(\ln(2\pi\,\text{RSS}/n)+1\big)$, so $2(\ell_B-\ell_A)=n\ln(\text{RSS}_A/\text{RSS}_B)=50\ln1.2=9.12$.`,
          String.raw`Under the null that B adds nothing, this is approximately $\chi^2_2$ (two extra parameters), giving $p=0.0105$.`,
          String.raw`The exact F test uses $F=\dfrac{(120-100)/2}{100/45}=4.5$ on $(2,45)$ degrees of freedom, $p=0.0165$. The chi-square version is anti-conservative in small samples, so prefer F here.`,
          String.raw`AIC is $n\ln(\text{RSS}/n)+2p$ up to a constant: A is $49.77$, B is $44.66$, so AIC prefers B by about 5.1. BIC uses $p\ln n$ with $\ln50=3.912$: A is $55.51$, B is $54.22$, so BIC prefers B by only 1.3.`,
          "All four prefer the larger model, with the weakest support from BIC. If the p-value were 0.10 instead, BIC would pick the smaller model while AIC might still pick B. The penalties differ by design: AIC targets predictive accuracy and BIC targets recovering the true model."
        ]
      }
    ]
  },
  "c:cross-entropy-as-categorical-maximum-likelihood": {
    intro: "A categorical classifier gives one probability to each label. For an observed label the likelihood is its assigned probability. A one-hot label vector has one at the correct class and zero elsewhere, so cross-entropy with this vector is just the negative log of the correct class probability.",
    formula: String.raw`-\ell(\theta)=-\sum_i\log p_\theta(y_i\mid x_i)=-\sum_i\sum_k\mathbf 1\{y_i=k\}\log p_\theta(k\mid x_i)`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the gradient of softmax cross-entropy and verify it on a 3-class example",
        problem: "A classifier outputs logits $z=(2,1,0)$ for a 3-class problem and the true class is the first one. Compute the softmax probabilities and the cross-entropy loss. Then derive the gradient with respect to the logits, show it is $p-y$, and check it against a numerical derivative.",
        steps: [
          String.raw`Softmax: $p_k=e^{z_k}/\sum_je^{z_j}$. The denominator is $e^2+e^1+e^0=7.389+2.718+1=11.107$, so $p=(0.6652,\,0.2447,\,0.0900)$, which sums to 1.`,
          String.raw`The one-hot cross-entropy picks out the true class: $L=-\ln p_0=-\ln0.6652=0.4076$ nats. Equivalently it is the negative log-likelihood of one categorical observation.`,
          String.raw`Rewrite the loss in terms of logits: $L=-z_y+\ln\sum_je^{z_j}$. Differentiating, $\dfrac{\partial L}{\partial z_k}=-\mathbf 1\{k=y\}+\dfrac{e^{z_k}}{\sum_je^{z_j}}=p_k-y_k$. The gradient is just the predicted distribution minus the target.`,
          String.raw`Numerically, $p-y=(0.6652-1,\,0.2447,\,0.0900)=(-0.3348,\,0.2447,\,0.0900)$. A central finite difference with step $10^{-6}$ on each logit returns $(-0.33476,\,0.24473,\,0.09003)$, matching.`,
          String.raw`Sanity checks: the gradient entries sum to 0 (probabilities sum to 1 and the target sums to 1), reflecting that adding a constant to all logits changes nothing. Each entry lies in $[-1,1]$, so the gradient cannot explode, and for a confident wrong prediction it approaches $\pm1$ rather than vanishing (unlike a sigmoid with squared error).`
        ],
        result: String.raw`$p=(0.665,\,0.245,\,0.090)$, loss $0.408$, gradient $p-y=(-0.335,\,0.245,\,0.090)$. The simple form $p-y$ is why softmax plus cross-entropy is the default for classification: the same expression arises for logistic regression, for a linear softmax layer and for the output layer of a language model, and it has no vanishing-gradient term from the nonlinearity.`
      },
      {
        tag: "Real world · LLM training",
        title: "Compare two language models with different tokenizers fairly",
        problem: "Model A has validation loss 1.9 nats per token on a tokenizer averaging 4 characters per token. Model B has validation loss 1.6 nats per token on a different tokenizer averaging 3 characters per token. Both are evaluated on the same text. Which model is better, and what is the perplexity of each?",
        steps: [
          String.raw`The loss is the average negative log-likelihood, $\frac1N\sum-\ln p(\text{token}_t\mid\text{context})$, which is categorical cross-entropy summed over positions. Perplexity is its exponential: $e^{1.9}=6.69$ for A and $e^{1.6}=4.95$ for B.`,
          "These numbers are not comparable. Each model predicts a different number of tokens for the same text, and a shorter token (3 characters) is easier to predict on average than a longer one (4 characters).",
          String.raw`Normalize by the text itself. Total code length for $T$ characters is (loss per token) times (tokens), and tokens $=T/\text{chars per token}$. Per character, A has $1.9/4=0.475$ nats and B has $1.6/3=0.533$ nats.`,
          String.raw`Convert nats to bits by dividing by $\ln2=0.6931$: A has $0.685$ bits per character and B has $0.769$ bits per character. Equivalently A costs $1.9/\ln2=2.741$ bits per token and B costs $2.308$ bits per token.`,
          "Per-character perplexity makes the same point: $e^{0.475}=1.61$ for A against $e^{0.533}=1.70$ for B."
        ],
        result: "Model A is better. B's lower token-level loss and perplexity (1.6 against 1.9, and 4.95 against 6.69) are only an artifact of its shorter tokens. Always compare language models in bits per byte or per character, or on a fixed tokenizer. The cross-entropy also reads as compression: A needs about 0.685 bits per character to encode the text, versus 0.769 for B."
      }
    ],
    takeaway: "Equal classification accuracy can hide different confidence and cross-entropy; use stable log probabilities rather than taking logs of rounded softmax outputs.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "What should the loss be at initialization? A debugging heuristic",
        question: "A freshly initialized 1,000-class image classifier shows a first-batch cross-entropy loss of 12. A 50,000-token language model starts with loss 10.8. Which one is suspicious? Derive the expected loss for near-uniform predictions and explain what a very high starting loss tells you.",
        hint: String.raw`A uniform predictor assigns probability $1/K$ to every class, so every example has loss $\ln K$.`,
        answer: [
          String.raw`With small random logits the softmax is near uniform, so each example has loss $\approx-\ln(1/K)=\ln K$. For $K=1000$ this is $6.908$, and for a 50,000-token vocabulary it is $10.82$.`,
          "The language model's 10.8 is exactly right. The classifier's 12 is far above $6.91$, which signals logits with large magnitude at initialization (for example a final layer with too large an initial scale, missing normalization, or unscaled inputs): the network starts out confidently wrong.",
          String.raw`Why 12 is bad: a loss of 12 means the true class gets probability about $e^{-12}\approx6\times10^{-6}$ on average, against $10^{-3}$ for a uniform guess. Early training then wastes steps shrinking logits and may produce large gradients.`,
          "The related check is to overfit a tiny batch of 10 examples. If the loss does not reach about 0, the bug is in the model, labels or optimizer rather than in the data.",
          String.raw`Class-prior variant: if the classes are imbalanced, a good initialization sets the output bias to the log prior, which starts the loss at the prior entropy instead of $\ln K$ and removes the long initial phase where the network just learns the marginal distribution.`
        ]
      },
      {
        tag: "Real world · fraud detection",
        title: "A 0.05 log loss looks tiny, but how does it compare with the baseline?",
        question: "Fraud occurs in 1% of transactions. A new model reports validation log loss 0.050 nats and 99% accuracy. Compute the log loss of the trivial model that predicts the base rate for everyone, and say how much skill the new model really has.",
        hint: String.raw`The best constant predictor has loss equal to the entropy of the label distribution, $-p\ln p-(1-p)\ln(1-p)$.`,
        answer: [
          String.raw`The best constant prediction is $q=0.01$, with expected loss $-0.01\ln0.01-0.99\ln0.99=0.0461+0.0099=0.0560$ nats (0.0808 bits).`,
          String.raw`The model's 0.050 is only $1-0.050/0.0560=10.7\%$ lower than the baseline. A "skill score" $1-L/H$ near 0 means the model barely beats the base rate, although 0.050 looks tiny in isolation.`,
          String.raw`Accuracy is even less informative: predicting "legitimate" for everyone has 99% accuracy and no value, while its log loss would be enormous if it tried to output probability 0 for fraud ($\ln(1/0)=\infty$).`,
          "Better reporting: log loss relative to the base-rate entropy, PR-AUC and recall at a fixed precision, plus calibration plots. A model with loss 0.040 would show a 28.6% reduction, a meaningful improvement.",
          "Trap: log loss is dominated by the rare class contributions. Check the loss separately on fraud and on legitimate examples before celebrating or panicking."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why cross-entropy is minimized by the truth, and what label smoothing does to the optimum",
        question: String.raw`Show that $H(p,q)=H(p)+D_{\text{KL}}(p\Vert q)$ and conclude that cross-entropy is minimized at $q=p$. Then consider $K=10$ classes with label smoothing $\varepsilon=0.1$ (target 0.91 for the true class and 0.01 for each other class). What is the optimal logit gap between the true class and the others, and what is the minimum loss?`,
        hint: String.raw`Write $H(p,q)=-\sum p\ln q=\sum p\ln\frac pq-\sum p\ln p$ and use Gibbs' inequality. With smoothing the loss target is the smoothed distribution, which has positive entropy.`,
        answer: [
          String.raw`$H(p,q)=-\sum_kp_k\ln q_k=\sum_kp_k\ln\dfrac{p_k}{q_k}-\sum_kp_k\ln p_k=D_{\text{KL}}(p\Vert q)+H(p)$.`,
          String.raw`Gibbs' inequality, $D_{\text{KL}}\ge0$ with equality iff $q=p$ (from Jensen's inequality applied to $-\ln$), shows that cross-entropy is minimized by predicting the true conditional distribution. This is why log loss is a proper scoring rule and trains calibrated probabilities.`,
          String.raw`With hard one-hot targets the entropy $H(p)$ is 0, so the minimum is 0 but is reached only as $q_y\to1$. The logits must diverge to infinity, which fuels overconfidence and large weights.`,
          String.raw`With smoothing the target is $p=(0.91,0.01,\dots,0.01)$ and the optimum is $q=p$. The optimal logit gap is $\ln(0.91/0.01)=\ln91=4.511$, finite and reached by a bounded network.`,
          String.raw`The minimum loss is $H(p)=-0.91\ln0.91-9(0.01)\ln0.01=0.0858+0.4145=0.500$ nats, not 0. A training loss below 0.5 would mean overfitting the smoothed target. The cost: smoothing can hurt distillation and calibration of the second-ranked classes, since the incorrect-class probabilities are forced to be uniform.`
        ]
      }
    ]
  },
  "c:maximum-a-posteriori-estimation-and-regularisati": {
    intro: "Maximum a posteriori (MAP) chooses the parameter maximizing posterior probability mass or density. The posterior is proportional to likelihood times prior. In a minimization objective, the negative log prior acts as a regularization penalty that favors some parameter values over others.",
    formula: String.raw`\hat\theta_{\rm MAP}=\arg\min_\theta[-\log p(D\mid\theta)-\log p(\theta)],\qquad -\log p(\theta)=\frac{\|\theta\|_2^2}{2\tau^2}+\text{constant}\quad(\theta\sim\mathcal N(0,\tau^2I))`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive ridge regression as MAP and identify the penalty strength from the noise and prior scales",
        problem: String.raw`Linear regression has $y=X\beta+\varepsilon$ with $\varepsilon\sim\mathcal N(0,\sigma^2I)$ and a prior $\beta\sim\mathcal N(0,\tau^2I)$. Show that the MAP estimate is the ridge solution and identify $\lambda$ in terms of $\sigma$ and $\tau$. Then check it on a one-parameter problem: the mean of $n=4$ observations with $\bar x=3$, $\sigma=2$, $\tau=1$.`,
        steps: [
          String.raw`The posterior is proportional to likelihood times prior, so $$-\ln p(\beta\mid y)=\frac{\|y-X\beta\|^2}{2\sigma^2}+\frac{\|\beta\|^2}{2\tau^2}+\text{constant}.$$`,
          String.raw`Multiply by $2\sigma^2$ (which does not change the minimizer): $\|y-X\beta\|^2+\dfrac{\sigma^2}{\tau^2}\|\beta\|^2$. This is ridge regression with $\lambda=\sigma^2/\tau^2$. A tighter prior (smaller $\tau$) or noisier data (larger $\sigma$) means a larger $\lambda$.`,
          String.raw`Setting the gradient to zero gives $\hat\beta_{\text{MAP}}=(X^\top X+\lambda I)^{-1}X^\top y$. Unlike the MLE, this exists even when $X^\top X$ is singular, because $X^\top X+\lambda I$ is positive definite for $\lambda>0$.`,
          String.raw`For the scalar mean problem, $X$ is the vector of ones, $X^\top X=n=4$, and $\lambda=\sigma^2/\tau^2=4$. Then $\hat\mu=\dfrac{n\bar x}{n+\lambda}=\dfrac{4\times3}{4+4}=1.5$. Equivalent form: the weight on the data is $\dfrac{n\tau^2}{n\tau^2+\sigma^2}=\dfrac48=0.5$ applied to the MLE 3.`,
          String.raw`The posterior is Gaussian, so the MAP equals the posterior mean, with posterior variance $\dfrac1{n/\sigma^2+1/\tau^2}=\dfrac1{1+1}=0.5$. This is half the MLE's variance $\sigma^2/n=1$.`,
          String.raw`As $n\to\infty$ with $\lambda$ fixed, the data weight $n/(n+\lambda)\to1$, so the prior washes out and the MAP converges to the MLE.`
        ],
        result: String.raw`MAP under a Gaussian prior is ridge regression with $\lambda=\sigma^2/\tau^2$. In the example the estimate shrinks the sample mean from 3 to 1.5, trading bias toward 0 for a posterior variance of 0.5 instead of 1. The prior behaves like extra pseudo-observations: here it acts like $\lambda=4$ observations at zero. Regularization strength is therefore a statement about how large you believe coefficients can be relative to noise.`
      },
      {
        tag: "Real world · ad ranking",
        title: "Rank new ads by a smoothed CTR instead of the raw ratio",
        problem: "Historical ads suggest CTRs are around 4%, which we encode as a Beta(2, 48) prior. Ad A has 3 clicks in 20 impressions, ad B has 0 clicks in 5, and ad C has 40 clicks in 800. Compute the MLE, MAP and posterior mean for each and decide how to rank them.",
        steps: [
          String.raw`With a Beta($\alpha,\beta$) prior and $k$ clicks in $n$ impressions the posterior is Beta($\alpha+k,\beta+n-k$). The mode is $\dfrac{k+\alpha-1}{n+\alpha+\beta-2}$ and the mean is $\dfrac{k+\alpha}{n+\alpha+\beta}$. The prior mean here is $2/50=4\%$.`,
          String.raw`Ad A: MLE $3/20=15\%$. MAP $=\dfrac{3+1}{20+48}=\dfrac4{68}=5.88\%$. Posterior mean $=\dfrac5{70}=7.14\%$.`,
          String.raw`Ad B: MLE $0\%$, which would rank it last forever and set its predicted revenue to zero. MAP $=\dfrac1{53}=1.89\%$ and posterior mean $=\dfrac2{55}=3.64\%$.`,
          String.raw`Ad C: MLE $5.00\%$, MAP $=\dfrac{41}{848}=4.83\%$ and posterior mean $4.94\%$. With plenty of data the prior barely moves the estimate.`,
          String.raw`Uncertainty remains in the ranking. The posterior 90% interval for A is $[2.9\%,\,12.8\%]$ and for C it is $[3.8\%,\,6.2\%]$. A simulation of 1,000,000 posterior draws gives $P(p_A>p_C)=0.74$.`,
          String.raw`Interpretation of the prior: Beta(2, 48) behaves like 50 pseudo-impressions with 2 pseudo-clicks added to every ad. Ad A has only 20 real impressions, so the prior supplies $50/70=71\%$ of its information. Ad C has 800, so the prior supplies only $50/850=6\%$.`
        ],
        result: String.raw`Shrinkage turns the raw $15\%$ for ad A into about $7\%$ and the raw $0\%$ for ad B into about $3.6\%$, so the ranking no longer hinges on tiny samples. A still ranks above C on expected CTR, but only with 74% confidence, so a bandit approach (for example Thompson sampling on these posteriors) keeps showing A to learn more. Using the MLE would over-promote A and permanently bury B.`
      }
    ],
    takeaway: "A Gaussian prior gives a squared L2 penalty, while independent Laplace priors give an L1 penalty. MAP is a point estimate and can change under nonlinear reparameterization.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Lasso as a Laplace prior and why it produces exact zeros",
        question: String.raw`In a one-dimensional problem with least-squares estimate $z$, minimize $\tfrac12(\beta-z)^2+\lambda|\beta|$ (a Laplace prior) and compare with the ridge version $\tfrac12(\beta-z)^2+\tfrac\lambda2\beta^2$ (a Gaussian prior). Compute both for $z=1.5$ and $z=0.8$ with $\lambda=1$ and explain which prior yields sparsity.`,
        hint: String.raw`For the L1 problem, use the subgradient: $\beta-z+\lambda\,\text{sign}(\beta)=0$ if $\beta\ne0$, and $0\in[-z-\lambda,\,-z+\lambda]$ means $\beta=0$.`,
        answer: [
          String.raw`L1: if $\beta>0$, set $\beta-z+\lambda=0$ giving $\beta=z-\lambda$, valid only when $z>\lambda$. The solution is the soft-threshold $\hat\beta=\text{sign}(z)\max(|z|-\lambda,0)$.`,
          String.raw`With $\lambda=1$: $z=1.5\mapsto0.5$, and $z=0.8\mapsto0$ (the whole region $|z|\le\lambda$ collapses to exactly 0). For $z=-2.2$ the result is $-1.2$.`,
          String.raw`L2: the derivative gives $\hat\beta=z/(1+\lambda)$. With $\lambda=1$: $z=1.5\mapsto0.75$ and $z=0.8\mapsto0.4$. Ridge shrinks proportionally and never reaches zero.`,
          String.raw`Probabilistic view: the Laplace prior $p(\beta)\propto e^{-|\beta|/b}$ has a kink at 0, giving a nonzero prior-gradient of constant size that can cancel the data gradient exactly. In regression with the objective $\tfrac12\|y-X\beta\|^2+\lambda\|\beta\|_1$, the matching penalty is $\lambda=\sigma^2/b$ for noise sd $\sigma$ and Laplace scale $b$.`,
          String.raw`Trap: the lasso soft threshold also shrinks large coefficients by a constant $\lambda$, adding bias. The adaptive lasso, SCAD or the relaxed lasso (refit on the selected set) reduce this bias. Also note that the MAP is sparse, but the full Laplace posterior mean is not sparse.`
        ]
      },
      {
        tag: "Real world · model tuning",
        title: "Translate a prior belief into a ridge penalty, including the sample-size trap",
        question: String.raw`You standardize features and believe each coefficient has magnitude about 0.5 (prior sd $\tau=0.5$), with noise sd $\sigma=1$. What ridge $\lambda$ does that imply for the objective $\|y-X\beta\|^2+\lambda\|\beta\|^2$? If your training code instead minimizes the mean squared error over $n=10{,}000$ rows plus a penalty, what penalty coefficient reproduces the same fit?`,
        hint: String.raw`Use $\lambda=\sigma^2/\tau^2$, then divide the entire objective by $n$.`,
        answer: [
          String.raw`$\lambda=\sigma^2/\tau^2=1/0.25=4$. A numerical check on simulated data confirms that minimizing $\|y-X\beta\|^2/(2\sigma^2)+\|\beta\|^2/(2\tau^2)$ gives the same coefficients as $(X^\top X+4I)^{-1}X^\top y$.`,
          String.raw`The convention matters. scikit-learn's Ridge minimizes $\|y-X\beta\|^2+\alpha\|\beta\|^2$, so $\alpha=4$ reproduces the MAP estimate.`,
          String.raw`If the code minimizes $\frac1n\|y-X\beta\|^2+\mu\|\beta\|^2$, divide the target objective by $n$: $\mu=\lambda/n=4/10{,}000=4\times10^{-4}$. A deep-learning optimizer whose weight_decay adds $\text{wd}\cdot\beta$ to the gradient is applying a penalty $\frac{\text{wd}}2\|\beta\|^2$, so it needs $\text{wd}=2\mu=8\times10^{-4}$.`,
          String.raw`Using $\mu=4$ by mistake would be 10,000 times too strong and flatten all coefficients to nearly zero. Conversely, copying a tuned $\lambda$ between datasets of different size changes the effective prior, since the data term scales with $n$ and the penalty does not.`,
          "In practice, treat the prior-based value as a starting point and tune it by cross-validation, but the prior calculation gives a sensible search range and a way to sanity-check a tuned value."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "The same prior, two parameterizations, two different MAP estimates",
        question: String.raw`A coin shows 7 heads in 10 flips. Use a uniform prior on $p$. Find the MAP of $p$. Now reparameterize with the logit $\theta=\ln\frac p{1-p}$, keep the same prior belief (uniform on $p$), and maximize the posterior density over $\theta$. Do you get the same $p$? What is the lesson for MAP?`,
        hint: String.raw`A density transforms with the Jacobian: $p_\Theta(\theta)=p_P(p)\,|dp/d\theta|$ and $dp/d\theta=p(1-p)$.`,
        answer: [
          String.raw`In $p$-space the posterior density is $\propto p^7(1-p)^3$ (uniform prior), maximized at $p=7/10=0.7$, the MLE.`,
          String.raw`In $\theta$-space the prior density is $p_\Theta(\theta)=1\cdot p(1-p)$, because $dp/d\theta=p(1-p)$. The posterior density in $\theta$ is $\propto p^{7}(1-p)^3\cdot p(1-p)=p^8(1-p)^4$.`,
          String.raw`Maximizing over $\theta$ is the same as maximizing $p^8(1-p)^4$ over $p$ (since $p$ is a monotone function of $\theta$), giving $p=8/12=0.667$. Numerical optimization over $\theta$ confirms it.`,
          "So the MAP depends on the parameterization, because a mode of a density is not preserved by a nonlinear change of variables. The MLE is invariant (the likelihood is a function, not a density), the posterior median is invariant under monotone maps, and the posterior mean is not invariant.",
          "Lesson: report MAP with its parameterization, or prefer posterior means, medians or full posteriors when the choice should not matter. In ML this is rarely visible, but it is why \"MAP with a flat prior\" is not automatically the MLE unless the flat prior is in the parameterization you optimize."
        ]
      }
    ]
  },
  "c:the-bias-variance-trade-off": {
    intro: "At one input, prediction error on a new noisy label comes from systematic bias, sensitivity to the training sample, and irreducible noise in the new label. More flexible models may reduce systematic error but increase variability between training runs. Validation on held-out data helps choose flexibility.",
    formula: String.raw`\mathbb E_{D,Y}[(Y-\hat f_D(x))^2]=(\mathbb E_D[\hat f_D(x)]-f(x))^2+\operatorname{Var}_D(\hat f_D(x))+\sigma^2(x),\qquad f(x)=\mathbb E[Y\mid x]`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the bias-variance decomposition and measure it for polynomial fits",
        problem: String.raw`Data come from $y=\sin(2\pi x)+\varepsilon$ with $\varepsilon\sim\mathcal N(0,0.3^2)$, using $N=20$ equally spaced training inputs per dataset. An interviewer asks: "Derive the decomposition of the expected squared error at a test point, then tell me what you expect for polynomial degrees 1, 3 and 9 at $x_0=0.3$, and how you would measure it."`,
        steps: [
          String.raw`Let $f=\sin(2\pi x_0)=0.951$ and let $\hat f$ be the fitted value, which depends on the random training set. The new label is $Y=f+\varepsilon$, independent of $\hat f$. Expand: $\mathbb E[(Y-\hat f)^2]=\mathbb E[(f-\hat f)^2]+\sigma^2$, since the cross term $2\mathbb E[\varepsilon]\,\mathbb E[f-\hat f]$ vanishes.`,
          String.raw`Add and subtract $\mathbb E[\hat f]$ inside the first term: $\mathbb E[(f-\hat f)^2]=(f-\mathbb E\hat f)^2+\text{Var}(\hat f)$, because the cross term $2(f-\mathbb E\hat f)\,\mathbb E[\mathbb E\hat f-\hat f]$ is zero. Together, $$\text{Error}=\text{Bias}^2+\text{Variance}+\sigma^2.$$`,
          String.raw`Measure by simulation: draw 4,000 training sets, fit each, and record the prediction at $x_0$. Degree 1: mean prediction is $0.325$, bias $-0.626$, bias$^2=0.391$, variance $0.0065$. Degree 3: bias$^2=0.0059$, variance $0.0140$. Degree 9: bias$^2\approx0.000003$, variance $0.0334$.`,
          String.raw`Add the noise $\sigma^2=0.09$: the total is $0.488$ (degree 1), $0.110$ (degree 3) and $0.123$ (degree 9). Direct simulation of fresh noisy labels gives $0.489$, $0.111$ and $0.123$, so the decomposition checks out.`,
          String.raw`Averaged over the whole input range, bias$^2$ is $0.194,\,0.0050,\,0.00001$ and variance is $0.0084,\,0.0156,\,0.0407$ for degrees 1, 3, 9. Average test errors are therefore about $0.293$, $0.111$ and $0.131$: a U-shape with the minimum at the cubic.`
        ],
        result: "Underfitting (degree 1) is a bias problem: bias$^2$ accounts for $0.39$ of the $0.49$ error. Overfitting (degree 9) is a variance problem: nearly all its reducible error is variance, which is $2.4$ times that of degree 3. The noise term $0.09$ is a floor that no model can beat. In real projects bias and variance cannot be computed directly because $f$ is unknown, so you estimate them with bootstraps or read the pattern from training and validation curves."
      },
      {
        tag: "Real world · retail demand forecasting",
        title: "Shrink store-level forecasts toward the chain average",
        problem: String.raw`A chain forecasts weekly demand per store using the mean of 5 weeks of history. Weekly noise has variance $\sigma^2=100$ (units squared), and true store means vary across stores with variance $\tau^2=20$ around the chain mean $m$. The sample mean has MSE $\sigma^2/n=20$. Would shrinking each store's mean toward $m$ help, and by how much?`,
        steps: [
          String.raw`The raw store mean is unbiased with variance $\sigma^2/n=100/5=20$, so its MSE is 20. It is a pure-variance estimator.`,
          String.raw`Shrunk estimator: $\hat\mu=m+B(\bar x-m)$ with $B\in[0,1]$. Conditional on the store's true mean $\mu$, its bias is $(B-1)(\mu-m)$ and its variance is $B^2\sigma^2/n$.`,
          String.raw`Average over stores, where $\mathbb E[(\mu-m)^2]=\tau^2=20$: $\text{MSE}(B)=B^2\cdot20+(1-B)^2\cdot20$. This is minimized at $B^*=\dfrac{\tau^2}{\tau^2+\sigma^2/n}=\dfrac{20}{40}=0.5$, giving $\text{MSE}=0.25\times20+0.25\times20=10$.`,
          "A simulation of 200,000 stores agrees: raw MSE $20.0$ and shrunk MSE $9.98$. Shrinkage halves the average error.",
          String.raw`The price is paid by unusual stores. A store whose true mean is $2\tau=8.9$ units above the chain average has shrunk MSE $0.25\times20+0.25\times80=25$, which is worse than the raw 20. Average improvement is not uniform improvement.`,
          String.raw`In practice $m$, $\tau^2$ and $\sigma^2$ are estimated from the data: the variance of the raw store means across stores estimates $\tau^2+\sigma^2/n=40$, so $\hat\tau^2=40-20=20$. This is empirical Bayes, and it is the same idea as random-effects models and ridge regression.`
        ],
        result: "Use $B=0.5$: forecast each store as the average of its own 5-week mean and the chain mean. The average MSE drops from 20 to 10. The more history a store has, the larger $B$: with 20 weeks of data, $B=20/(20+5)=0.8$. Flag stores that are structurally different (new format, tourist area) so they are not shrunk toward the wrong center."
      }
    ],
    takeaway: "The irreducible noise term concerns an independent new label. Low training error does not mean low variance across possible training sets.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Why averaging many models cuts variance but only up to a floor",
        question: String.raw`You average $B$ predictors, each with variance $\sigma^2=1$ at a given input and pairwise correlation $\rho=0.3$ between their predictions (for example bagged trees). Derive the variance of the average, evaluate it for $B=1,10,100$ and $B\to\infty$, and say why random forests add feature subsampling.`,
        hint: String.raw`Use $\text{Var}(\bar f)=\frac1{B^2}\big(B\sigma^2+B(B-1)\rho\sigma^2\big)$.`,
        answer: [
          String.raw`The variance of a sum counts $B$ variance terms and $B(B-1)$ covariance terms: $\text{Var}(\bar f)=\dfrac{B\sigma^2+B(B-1)\rho\sigma^2}{B^2}=\rho\sigma^2+\dfrac{1-\rho}{B}\sigma^2$.`,
          String.raw`With $\sigma^2=1$, $\rho=0.3$: $B=1$ gives $1$, $B=10$ gives $0.37$, $B=100$ gives $0.307$ and $B\to\infty$ gives $0.30$. Most of the gain is in the first 10 models, and no number of models gets below $\rho\sigma^2=0.3$.`,
          String.raw`If the predictors were independent ($\rho=0$), variance would fall as $1/B$ without a floor. The floor arises because models trained on bootstrap samples of the same data make correlated mistakes.`,
          String.raw`Random forests try to reduce $\rho$ by considering only a random subset of features at each split. This slightly raises each tree's variance and bias, but lowers $\rho$ more, so the floor drops.`,
          "Bias is unchanged by averaging (the mean of the average equals the average of the means), so bagging helps flexible, high-variance learners such as deep trees and does little for high-bias learners such as linear models."
        ]
      },
      {
        tag: "Real world · model diagnosis",
        title: "Read a learning curve: is this a bias or a variance problem?",
        question: "Estimated human-level error on a task is 1%. Model X has training error 2% and validation error 15%. Model Y has training error 14% and validation error 15%. For each, decide whether the dominant problem is bias or variance, and name the first two interventions you would try.",
        hint: "Avoidable bias is training error minus the best achievable error. Variance is validation error minus training error.",
        answer: [
          String.raw`Model X: avoidable bias is $2\%-1\%=1\%$, variance is $15\%-2\%=13\%$. The model fits the training set and fails to generalize, so the main problem is variance (overfitting).`,
          String.raw`Model Y: avoidable bias is $14\%-1\%=13\%$, variance is $15\%-14\%=1\%$. The model cannot even fit its own training data, so the main problem is bias (underfitting).`,
          "For X, try more data or augmentation, stronger regularization (weight decay, dropout, early stopping), or a smaller model. For Y, try a larger or better-suited model, better features, longer training and a smaller regularization strength. More data does little for Y.",
          "Check by learning curve: plot training and validation error against training-set size. For high variance the curves are far apart and converge slowly as $n$ grows. For high bias both curves plateau at a high error close to each other.",
          "Caveat: both can be present at once, and mismatched train and validation distributions mimic a variance problem. Hold out a slice of training-distribution data to separate the two."
        ]
      },
      {
        tag: "Real world · human-labeled data",
        title: "How much headroom is left when labels are noisy?",
        question: "Raters label a score on a 0 to 10 scale. Repeated ratings of the same items show a noise standard deviation of 0.5. Your model has validation RMSE 0.62. How much of the error is reducible, and what is the best possible RMSE? Is a drive to RMSE 0.45 realistic?",
        hint: "The squared error decomposes into bias$^2$ + variance + noise variance, and the last term is a floor for predicting a new noisy label.",
        answer: [
          "The noise variance is $0.5^2=0.25$ and the model's MSE is $0.62^2=0.3844$. The reducible part (bias$^2$ + variance) is $0.3844-0.25=0.1344$, or 35% of the total error.",
          String.raw`Even a perfect model that knows the true mean score has MSE 0.25 against fresh noisy labels, so the best RMSE is $0.50$. The maximum possible improvement from 0.62 is $(0.62-0.50)/0.62=19\%$.`,
          "An RMSE of 0.45 on single noisy labels is below the floor. If you see it, suspect leakage, duplicated items between train and validation, or an evaluation against averaged labels (which have lower noise).",
          String.raw`The reducible part has an RMSE-like scale of $\sqrt{0.1344}=0.367$, which is the typical distance between the model and the true mean score. That is the quantity to track if label noise stays constant.`,
          "Interpretation for planning: a better model can cut MSE by at most 0.134 (a 35% reduction), so decide whether that is worth the cost, or invest in cleaner labels and better label aggregation instead."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "Bias and variance of the cross-validation estimate itself",
        question: String.raw`You have $n=200$ labeled examples and the true error of a model trained on $m$ examples follows the learning curve $\text{err}(m)=0.10+20/m$. Compute the bias of the 5-fold, 10-fold and leave-one-out estimates of the error of the model trained on all 200. Why might leave-one-out still be a worse choice than 10-fold?`,
        hint: String.raw`In $K$-fold CV, each model trains on $n(K-1)/K$ examples, so its expected error is $\text{err}(n(K-1)/K)$. Think about how correlated the $K$ trained models are.`,
        answer: [
          String.raw`Target: $\text{err}(200)=0.10+0.10=0.200$.`,
          "5-fold trains on 160: $0.10+20/160=0.225$, bias $+0.025$. 10-fold trains on 180: $0.10+0.1111=0.2111$, bias $+0.011$. Leave-one-out trains on 199: $0.10+0.1005=0.2005$, bias $+0.0005$.",
          "So the estimates are pessimistic (biased upward), because models trained on less data do worse than the final model, and the bias falls as $K$ grows.",
          "Variance goes the other way. LOO models are trained on nearly identical sets, so their errors are highly correlated, and by the correlated-average formula the variance of the mean of $n$ strongly correlated terms barely shrinks. LOO can also be highly unstable for unstable learners such as trees. 5-fold or 10-fold usually balances the two.",
          "Practical guidance: 5 or 10 folds, repeated with different shuffles when data are small, and stratified for classification. Use LOO only when training is cheap, a closed form exists (linear smoothers) and the learner is stable."
        ]
      }
    ]
  },
  "c:fisher-information-and-the-cram-r-rao-bound": {
    intro: "The score is the derivative of the log likelihood with respect to a parameter. Fisher information is the expected squared score and measures how sensitive the observations’ distribution is to parameter changes. For a scalar parameter under regularity conditions, the Cramér–Rao bound limits how small an unbiased estimator’s variance can be.",
    formula: String.raw`I_1(\theta)=\mathbb E_\theta[(\partial_\theta\log p_\theta(X))^2],\qquad I_n=nI_1,\qquad \operatorname{Var}_\theta(\hat\theta)\ge\frac1{I_n(\theta)}`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Compute the Fisher information of a Bernoulli three ways and use it to size a poll",
        problem: String.raw`For $X\sim\text{Bernoulli}(p)$, compute the Fisher information using the variance of the score and the negative expected second derivative, then derive the Cramér-Rao bound for $n$ observations. Show that the sample proportion attains it, and compare the sample sizes needed for a 95% margin of error of $\pm0.01$ at $p=0.5$ and $p=0.1$.`,
        steps: [
          String.raw`$\ln p(x;p)=x\ln p+(1-x)\ln(1-p)$. The score is $\dfrac{\partial}{\partial p}\ln p(x;p)=\dfrac xp-\dfrac{1-x}{1-p}$.`,
          String.raw`Its mean is $p\cdot\frac1p-(1-p)\cdot\frac1{1-p}=0$ (a general property of the score). Its second moment is $p\cdot\dfrac1{p^2}+(1-p)\cdot\dfrac1{(1-p)^2}=\dfrac1p+\dfrac1{1-p}=\dfrac1{p(1-p)}$. So $I_1(p)=\dfrac1{p(1-p)}$.`,
          String.raw`Second route: $-\partial^2_p\ln p=\dfrac x{p^2}+\dfrac{1-x}{(1-p)^2}$ has expectation $\dfrac1p+\dfrac1{1-p}$, the same value. A numerical check at $p=0.3$: both give $4.762$.`,
          String.raw`For $n$ iid observations $I_n=n/(p(1-p))$, so any unbiased estimator has $\text{Var}\ge p(1-p)/n$. The sample proportion has exactly this variance, so it attains the bound: it is efficient.`,
          String.raw`Margin $\pm1.96\sqrt{p(1-p)/n}=0.01$ means $n=1.96^2\,p(1-p)/0.0001$. For $p=0.5$: $n=9{,}604$. For $p=0.1$: $n=3{,}457$. Rare outcomes need fewer samples for the same absolute margin.`,
          String.raw`On the log-odds scale, $\eta=\ln\frac p{1-p}$, the information transforms as $I_\eta=I_p(dp/d\eta)^2=\dfrac{p^2(1-p)^2}{p(1-p)}=p(1-p)$. The standard error of the estimated log-odds is $1/\sqrt{np(1-p)}$, which matches the delta method.`
        ],
        result: String.raw`$I_1(p)=1/(p(1-p))$ and the bound $p(1-p)/n$ is attained by $\hat p=k/n$. A poll at $p=0.5$ needs 9,604 respondents for $\pm1\%$, the worst case, while at $p=0.1$ it needs 3,457. Fisher information is largest where $p$ is near 0 or 1: a probability near an edge is easier to pin down in absolute terms.`
      },
      {
        tag: "Real world · experimentation platform",
        title: "How many users to estimate a sessions-per-week rate, and what overdispersion does to it",
        problem: String.raw`Weekly sessions per user are modeled as Poisson with mean $\lambda=4$. The product team wants the standard error of the estimated mean to be at most 0.1, and then wants to detect a lift of 0.2 sessions per week between two arms with 80% power at two-sided $\alpha=0.05$. How many users are required?`,
        steps: [
          String.raw`For one Poisson observation, $\ln p=x\ln\lambda-\lambda-\ln x!$, the score is $x/\lambda-1$ and $I_1(\lambda)=\text{Var}(X)/\lambda^2=1/\lambda$.`,
          String.raw`The Cramér-Rao bound for $n$ users is $\lambda/n$, and the sample mean attains it. For a standard error of 0.1 we need $\lambda/n\le0.01$, so $n\ge400$.`,
          String.raw`For the difference between two arms, $\text{Var}(\bar X_B-\bar X_A)=(\lambda_A+\lambda_B)/n\approx8/n$ per arm. Detecting $\Delta=0.2$ requires $n=(z_{0.975}+z_{0.8})^2\cdot8/\Delta^2$ with $(1.96+0.8416)^2=7.849$.`,
          String.raw`So $n=7.849\times8/0.04\approx1{,}570$ users per arm.`,
          String.raw`Sanity check on the first number: with $n=400$ users the standard error is $\sqrt{4/400}=0.1$, as required. Halving the standard error would need four times as many users, because information grows linearly in $n$ and the standard error is its inverse square root.`,
          "This assumes variance equals the mean. Real session counts are overdispersed. If the true variance is 3 times the mean, Fisher information per user falls to a third, and both sample sizes triple: 1,200 users for the standard error target and about 4,700 per arm for the lift test."
        ],
        result: "About 400 users estimate the weekly session rate to within 0.1, and about 1,570 users per arm detect a lift of 0.2 sessions per week under Poisson noise. With realistic overdispersion by a factor of 3 the figure rises to roughly 4,700 per arm. Always estimate the variance from historical data before sizing a test, since the information per user is what the bound is built on."
      }
    ],
    takeaway: "The simple bound is for unbiased estimators and needs regularity, such as differentiating under the integral. It is not a lower bound on the variance of every biased estimator.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Fisher information for the variance and the bound on s-squared",
        question: String.raw`For $X_i\sim\mathcal N(\mu,\sigma^2)$ with known $\mu$, find the Fisher information for $\sigma^2$ and the Cramér-Rao bound. For $n=10$ and $\sigma^2=1$, compare the bound with the variances of the unbiased estimator $s^2$ and the MLE $\text{SS}/n$, and explain why the MLE seems to "beat" the bound.`,
        hint: String.raw`Treat $v=\sigma^2$ as the parameter: $\ln p=-\frac12\ln(2\pi v)-\frac{(x-\mu)^2}{2v}$. The bound for a biased estimator is $(1+b'(v))^2/I_n$.`,
        answer: [
          String.raw`Score in $v$: $-\dfrac1{2v}+\dfrac{(x-\mu)^2}{2v^2}$. Its variance is $\dfrac{1}{4v^2}\text{Var}(Z^2)=\dfrac{2}{4v^2}=\dfrac1{2v^2}$, where $Z$ is standard normal and $\text{Var}(Z^2)=2$. So $I_n=\dfrac n{2\sigma^4}$ and the bound is $\dfrac{2\sigma^4}n=0.2$ at $n=10$.`,
          String.raw`The unbiased $s^2$ has variance $\dfrac{2\sigma^4}{n-1}=0.222$: close to the bound but above it, and no unbiased estimator of $\sigma^2$ attains it when $\mu$ is unknown. The ratio $0.2/0.222=0.9$ is the efficiency, which tends to 1.`,
          String.raw`The MLE $\text{SS}/n$ has variance $\dfrac{2(n-1)\sigma^4}{n^2}=0.18$, which is below 0.2. This does not violate the theory because the MLE is biased: its bias is $-\sigma^2/n$, so $b'(v)=-1/n$.`,
          String.raw`The bound for biased estimators is $(1+b')^2\cdot\dfrac{2\sigma^4}n=0.81\times0.2=0.162$, and $0.18\ge0.162$, as required. The MSE of the MLE, $0.18+0.01=0.19$, is lower than the MSE 0.222 of $s^2$.`,
          "Takeaway: the Cramér-Rao bound applies to unbiased estimators (or with the correction above). Trading a little bias for variance can lower MSE, which is the logic behind shrinkage."
        ]
      },
      {
        tag: "Real world · metrics aggregation",
        title: "Mean or median for a typical value? Efficiency as a Fisher-information ratio",
        question: String.raw`Under Gaussian data the sample median has asymptotic variance $\pi\sigma^2/(2n)$. Compute its efficiency relative to the mean and the extra data needed to match the mean. Then repeat for Laplace data (density $\tfrac1{2b}e^{-|x|/b}$, where the variance is $2b^2$ and the median's asymptotic variance is $b^2/n$). Which estimator should you use for heavy-tailed latency?`,
        hint: String.raw`Efficiency $=\text{Var}(\text{best})/\text{Var}(\text{alternative})$. Under Laplace, the median is the MLE.`,
        answer: [
          String.raw`Gaussian: the mean attains the bound $\sigma^2/n$, so the efficiency of the median is $\dfrac{\sigma^2/n}{\pi\sigma^2/(2n)}=\dfrac2\pi=0.637$. Simulation with $n=101$ gives $0.642$. The median needs $1/0.637=1.57$ times as many observations as the mean for the same precision.`,
          String.raw`Laplace: the mean has variance $2b^2/n$, while the median has $b^2/n$ and the Fisher information gives the bound $b^2/n$ (the median is the MLE). The efficiency of the mean is $1/2$. Simulation at $n=1001$ gives $n\,\text{Var}=2.00$ for the mean and $1.04$ for the median.`,
          "So neither estimator wins universally. The median costs 36% of the information if the data are exactly Gaussian, but the mean can waste half of it for heavy tails, and its variance is infinite for distributions such as Cauchy.",
          "For latency, which is right-skewed and heavy-tailed, the median (or a trimmed or winsorized mean) is the usual choice for a \"typical\" value, with percentiles for the tail. For quantities where totals matter, such as cost or revenue per user, the mean is the target, despite the noise.",
          "Trap: the efficiency comparison also assumes the two estimators target the same parameter. For skewed data the median and the mean estimate different things, so choose by the question first and by efficiency second."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When the Cramér-Rao bound fails: Uniform(0, theta)",
        question: String.raw`For $X_i\sim\text{Uniform}(0,\theta)$, a naive computation of the Fisher information gives $I_1=1/\theta^2$ and a bound of $\theta^2/n$. Yet the estimator $\frac{n+1}n\max_iX_i$ is unbiased with variance $\frac{\theta^2}{n(n+2)}$. Compute both for $n=5$ and $n=50$ and explain what went wrong.`,
        hint: String.raw`Check the regularity conditions: does the support depend on $\theta$? Is the expected score zero?`,
        answer: [
          String.raw`Naive: on the support, $\ln p=-\ln\theta$, so the score is $-1/\theta$ and its square is $1/\theta^2$ with probability 1. This gives $I_1=1/\theta^2$ and a "bound" $\theta^2/n$.`,
          String.raw`The unbiased estimator's variance is $\theta^2/(n(n+2))$. For $n=5$: $0.0286\,\theta^2$ against the "bound" $0.2\,\theta^2$. For $n=50$: $0.00038\,\theta^2$ against $0.02\,\theta^2$. The estimator beats the bound by a factor of $n+2$, which grows with $n$.`,
          String.raw`The theorem requires regularity: the support must not depend on $\theta$, so differentiation and integration can be exchanged. Here the support is $(0,\theta)$. The score has mean $-1/\theta\ne0$, which already violates the basic identity $\mathbb E[\text{score}]=0$.`,
          String.raw`The result is super-efficiency in the sense of the rate: the error shrinks like $1/n$ instead of $1/\sqrt n$, because a sample point near the boundary reveals $\theta$ sharply, with variance $\propto1/n^2$.`,
          "Interview point: always state the regularity conditions. Support depending on the parameter, parameters on the boundary and non-smooth likelihoods (such as the Laplace location) all change the rate or the form of the asymptotics."
        ]
      }
    ]
  },
  "c:expectation-maximisation": {
    intro: "Expectation–maximisation (EM) fits models with unobserved variables. The E-step uses current parameters to compute probabilities for the unobserved quantities given each observation. The M-step updates parameters by maximizing the resulting expected complete-data log likelihood, as if each possible assignment counted fractionally.",
    formula: String.raw`Q(\theta\mid\theta_t)=\mathbb E_{Z\mid X,\theta_t}[\log p_\theta(X,Z)],\qquad \theta_{t+1}=\arg\max_\theta Q(\theta\mid\theta_t)`,
    visual: {kind:"flow",steps:["Initialize parameters","E-step: update label probabilities","M-step: refit with fractional weights","Recompute and repeat"],caption:"Each iteration alternates between estimating hidden assignments and fitting the model to those soft assignments."},
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Run EM by hand on two coins with hidden identities",
        problem: String.raw`Five sessions of 10 flips were recorded, each using either coin A or coin B (equally likely, identity lost). The head counts are $8,2,9,3,7$. Start from $\theta_A=0.7$ and $\theta_B=0.4$. Carry out one full EM iteration by hand, then report where EM converges and what happens to the log-likelihood.`,
        steps: [
          String.raw`E-step: the responsibility of coin A for a session with $k$ heads is $r=\dfrac{\theta_A^k(1-\theta_A)^{10-k}}{\theta_A^k(1-\theta_A)^{10-k}+\theta_B^k(1-\theta_B)^{10-k}}$ (the binomial coefficient and the equal priors cancel). For $k=8$: $0.7^8\,0.3^2=0.005189$ and $0.4^8\,0.6^2=0.000236$, so $r=0.9565$.`,
          String.raw`Doing the same for all sessions gives $r_A=(0.957,\,0.012,\,0.987,\,0.040,\,0.863)$ and $r_B=1-r_A$. Sessions with many heads are attributed to A, and sessions with few to B.`,
          String.raw`Expected counts for A: heads $\sum r_Ak=0.957(8)+0.012(2)+0.987(9)+0.040(3)+0.863(7)=22.72$ out of $10\sum r_A=28.58$ flips. For B: heads $=29-22.72=6.28$ out of $50-28.58=21.42$ flips.`,
          String.raw`M-step: $\theta_A=22.72/28.58=0.795$ and $\theta_B=6.28/21.42=0.293$. These are weighted binomial MLEs where each session counts fractionally for each coin.`,
          String.raw`Iterating gives $(0.8006,\,0.2593)$, then $(0.8001,\,0.2546)$ and converges to $\theta_A\approx0.800$, $\theta_B\approx0.254$. The observed-data log-likelihood rises monotonically: $-11.745$ at the start, $-10.284$, $-10.214$, $-10.2128$ and then stays flat.`,
          "Sanity check: hard assignment (sessions 8, 9, 7 to A; sessions 2, 3 to B) gives $24/30=0.80$ and $5/20=0.25$, which the converged soft values approximate closely, since the sessions are well separated."
        ],
        result: String.raw`EM converges to $\theta_A\approx0.80$ and $\theta_B\approx0.25$ in a handful of iterations, increasing the likelihood each time. After one step the estimate is already $(0.795,\,0.293)$. EM is a coordinate-ascent scheme that alternates between guessing the hidden labels softly and refitting the parameters, which is why it is the standard approach for mixtures and models with missing data.`
      },
      {
        tag: "Real world · support operations",
        title: "Find quiet and busy regimes in hourly ticket counts without labels",
        problem: String.raw`A support team logs hourly ticket counts: $2,3,1,12,14,3,11,2$. The data seem to come from a quiet regime and a busy regime, but no one recorded which hour was which. Model each regime as Poisson and fit a two-component mixture with EM, starting at rates $\lambda_1=2$, $\lambda_2=10$ and mixing weight $\pi_1=0.5$.`,
        steps: [
          String.raw`E-step: for each count $c$, the responsibility of the quiet regime is $r=\dfrac{\pi_1\,\text{Pois}(c;\lambda_1)}{\pi_1\,\text{Pois}(c;\lambda_1)+(1-\pi_1)\,\text{Pois}(c;\lambda_2)}$. For the counts in order: $0.992,\,0.960,\,0.998,\,10^{-5},\,5\times10^{-7},\,0.960,\,6\times10^{-5},\,0.992$.`,
          String.raw`Sums: $\sum r=4.901$ (the effective number of quiet hours), $\sum rc=10.724$, $\sum(1-r)=3.099$ and $\sum(1-r)c=37.276$.`,
          String.raw`M-step: $\pi_1=4.901/8=0.613$. Each rate is a responsibility-weighted average of the counts: $\lambda_1=10.724/4.901=2.188$ and $\lambda_2=37.276/3.099=12.03$.`,
          String.raw`The observed-data log-likelihood goes from $-20.275$ to $-19.315$ after one iteration, then $-19.304$, and converges at $\pi_1=0.624$, $\lambda_1=2.199$, $\lambda_2=12.30$, with log-likelihood $-19.3043$.`,
          String.raw`Why these updates are natural: the Poisson MLE is the sample mean, so with fractional membership the M-step is just a weighted sample mean, with weights equal to each hour's responsibility. Likewise $\pi_1$ is the average responsibility, the fraction of hours that the model believes are quiet.`,
          String.raw`Sanity check: hard clustering of the counts into $\{1,2,2,3,3\}$ and $\{11,12,14\}$ gives rates $2.2$ and $12.33$ and a weight of $0.625$, nearly the same. This is expected, because the two regimes are far apart relative to Poisson noise.`
        ],
        result: "The fitted model says about 62% of hours are quiet (about 2.2 tickets per hour) and 38% are busy (about 12.3 tickets per hour). The responsibilities also tell you the probability that any given hour was busy, which supports staffing alerts. EM guarantees a monotone likelihood increase but only a local optimum, so in practice restart from several initial rates and compare the final log-likelihoods."
      }
    ],
    takeaway: "Exact EM steps do not decrease observed-data likelihood, but convergence does not establish a global optimum. Different starting points may give different answers.",
    practice: [
      {
        tag: "Real world · customer segmentation",
        title: "Choose the number of mixture components with BIC",
        question: "You fit 1-D Gaussian mixtures with $K=1,2,3$ components to $n=1000$ points. The maximized log-likelihoods are $-2150$, $-2040$ and $-2033$. Count the free parameters of each model, compute BIC and choose $K$. Why not simply pick the highest likelihood?",
        hint: String.raw`A 1-D Gaussian mixture has $K$ means, $K$ variances and $K-1$ free weights, so $3K-1$ parameters. BIC $=-2\ell+k\ln n$ (lower is better).`,
        answer: [
          String.raw`Parameters: $K=1$ has 2, $K=2$ has 5, $K=3$ has 8. Also $\ln1000=6.908$.`,
          "BIC: $K=1$: $4300+2(6.908)=4313.8$. $K=2$: $4080+5(6.908)=4114.5$. $K=3$: $4066+8(6.908)=4121.3$.",
          String.raw`BIC is lowest at $K=2$. Going from 2 to 3 components gains only $7$ log-likelihood units, which is below the penalty of $3\ln n/2=10.4$ units for three extra parameters. Going from 1 to 2 gains 110 units, far above its penalty.`,
          "The likelihood always increases with $K$, since a richer mixture nests the simpler one, so maximizing it just picks the largest model, and in the limit gives each point its own component with a degenerate variance.",
          "Caveats: the usual regularity conditions for BIC are shaky for mixtures (the null is on the boundary), so also check stability across random restarts, validate on held-out likelihood and ask whether the extra component has a meaningful business interpretation."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why EM never decreases the likelihood, and a fixed point that is not a solution",
        question: String.raw`Prove that each EM iteration satisfies $\ell(\theta_{t+1})\ge\ell(\theta_t)$. Then, for the two-coin problem with head counts $8,2,9,3,7$, show what happens if you initialize $\theta_A=\theta_B=0.55$.`,
        hint: String.raw`For any distribution $q$ over the hidden variable, $\ell(\theta)\ge F(q,\theta)=\mathbb E_q[\ln p(x,z;\theta)]-\mathbb E_q[\ln q]$ by Jensen's inequality, with equality when $q=p(z\mid x;\theta)$.`,
        answer: [
          String.raw`Jensen's inequality gives $\ell(\theta)=\ln\sum_zq(z)\frac{p(x,z;\theta)}{q(z)}\ge\sum_zq(z)\ln\frac{p(x,z;\theta)}{q(z)}=F(q,\theta)$, with equality exactly when $q(z)=p(z\mid x;\theta)$.`,
          String.raw`The E-step sets $q_t=p(z\mid x;\theta_t)$, so $F(q_t,\theta_t)=\ell(\theta_t)$. The M-step picks $\theta_{t+1}$ to maximize $F(q_t,\cdot)$, so $F(q_t,\theta_{t+1})\ge F(q_t,\theta_t)$. Chain them: $\ell(\theta_{t+1})\ge F(q_t,\theta_{t+1})\ge F(q_t,\theta_t)=\ell(\theta_t)$.`,
          String.raw`In the worked run the likelihood went $-11.745\to-10.284\to-10.214\to-10.2128$, never down. This guarantees monotone convergence of the likelihood values, not convergence to a global maximum.`,
          String.raw`With $\theta_A=\theta_B=0.55$ both coins explain each session identically, so every responsibility is exactly $0.5$. The M-step then gives $\theta_A=\theta_B=29/50=0.58$ (total heads over total flips), and the same thing repeats forever.`,
          "This symmetric point is a fixed point (a saddle of the likelihood) and EM cannot escape it. In practice, break the symmetry with random or k-means-based initialization, and run several restarts. The same issue appears as label switching and as components that collapse onto each other."
        ]
      },
      {
        tag: "Interview · machine learning",
        title: "Derive the mixing-weight update and show k-means is the zero-variance limit of EM",
        question: String.raw`For a Gaussian mixture with responsibilities $r_{ik}$, derive the M-step update for the weights $\pi_k$ using a Lagrange multiplier. Then consider equal weights, shared isotropic variance $\sigma^2$, and means $\mu_1=0$, $\mu_2=3$. For a point $x=1$, compute $r_{1}$ for $\sigma^2=1,0.1,0.01$ and explain the link with k-means.`,
        hint: String.raw`Maximize $\sum_{i,k}r_{ik}\ln\pi_k$ subject to $\sum_k\pi_k=1$. For the ratio of Gaussian densities use $\exp\!\big(-(x-\mu_1)^2/2\sigma^2\big)/\exp\!\big(-(x-\mu_2)^2/2\sigma^2\big)$.`,
        answer: [
          String.raw`The Lagrangian is $\sum_{i,k}r_{ik}\ln\pi_k+\nu(1-\sum_k\pi_k)$. Setting the derivative in $\pi_k$ to zero gives $\sum_ir_{ik}/\pi_k=\nu$. Summing over $k$ and using $\sum_kr_{ik}=1$ gives $\nu=n$, so $\pi_k=\frac1n\sum_ir_{ik}$: each weight is the average responsibility.`,
          String.raw`With equal weights and equal variances, $r_1=\dfrac1{1+\exp\!\big(-\frac{(x-\mu_2)^2-(x-\mu_1)^2}{2\sigma^2}\big)}$. For $x=1$: $(1-3)^2-(1-0)^2=3$, so $r_1=\dfrac1{1+e^{-1.5/\sigma^2}}$.`,
          String.raw`Evaluate: $\sigma^2=1$ gives $0.818$, $\sigma^2=0.1$ gives $0.9999997$ and $\sigma^2=0.01$ gives $1.000000$ to six decimals. Responsibilities sharpen to 0 or 1 as the variance shrinks.`,
          String.raw`In the limit $\sigma^2\to0$ every point is assigned entirely to its nearest mean, and the M-step for $\mu_k$ becomes the plain average of the points assigned to cluster $k$. That is Lloyd's k-means algorithm. Hence k-means is "hard EM" for equal-weight spherical Gaussians of vanishing variance.`,
          "What k-means gives up: it cannot represent clusters of different sizes, different spreads or elliptical shapes, and it gives no uncertainty for points between clusters, which a full mixture does through its fractional responsibilities."
        ]
      }
    ]
  },
  "c:confidence-intervals": {
    intro: "A confidence interval is a range computed from data by a method designed to capture a fixed population parameter at a specified long-run rate. A 95% procedure captures the true value in about 95% of repeated samples when its assumptions hold. The estimate gives the center; the standard error and a critical value set the margin.",
    formula: String.raw`\bar x\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n},\qquad z_{0.975}\approx1.96`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Wald, Wilson and exact intervals for a model's accuracy, plus the rule of three",
        problem: String.raw`A classifier gets 188 of 200 audit examples right, so $\hat p=0.94$. Build a 95% confidence interval three ways (Wald, Wilson, Clopper-Pearson) and say which you would report. Then a safety check finds 0 failures in 100 trials: give an upper bound on the failure rate.`,
        steps: [
          String.raw`Wald: the standard error is $\sqrt{\hat p(1-\hat p)/n}=\sqrt{0.94\times0.06/200}=0.01679$. The interval is $0.94\pm1.96\times0.01679=0.94\pm0.0329$, which is $[0.907,\,0.973]$.`,
          String.raw`Wilson: it inverts the score test, so the variance is evaluated at the candidate $p$ and not at $\hat p$. The center is $\dfrac{\hat p+z^2/2n}{1+z^2/n}=\dfrac{0.94+0.0096}{1.0192}=0.9318$ and the half-width is $\dfrac{z\sqrt{\hat p(1-\hat p)/n+z^2/4n^2}}{1+z^2/n}=0.0336$. The interval is $[0.898,\,0.965]$.`,
          String.raw`Clopper-Pearson (exact, from the binomial tails) gives $[0.8975,\,0.9686]$. It is deliberately conservative, so its true coverage is at least 95% for every $p$ and the interval is slightly wider than Wilson.`,
          "Compare: Wald is symmetric and its upper end $0.973$ is too optimistic near the boundary at 1. Wilson and exact pull the interval toward $0.5$ and are asymmetric, which is correct for a proportion close to 1. I would report Wilson (or exact for a regulatory setting).",
          String.raw`Rule of three: with zero failures in $n$ trials, solve $(1-p)^n=0.05$ to get $p=1-0.05^{1/n}\approx3/n$. For $n=100$ the exact one-sided 95% bound is $0.0295$ and the shortcut gives $0.03$.`,
          "Note that the Wald interval would be $[0,0]$ here because the estimated standard error is zero. That is exactly the case where it breaks, and why you never use it for rare events."
        ],
        result: "With 188 of 200 correct, accuracy is about 94% with a 95% interval of roughly 90% to 96.5% (Wilson), noticeably wider and shifted down compared with Wald. With zero failures in 100 trials the failure rate could still be as high as about 3%."
      },
      {
        tag: "Real world · experimentation",
        title: "Confidence interval for a click-through lift that is 'almost significant'",
        problem: "A search team tests a new ranking: control CTR is 5.0% and treatment CTR is 5.3%, with 40,000 users in each arm. Compute a 95% confidence interval for the absolute difference and for the relative lift, and decide what to tell the launch review.",
        steps: [
          String.raw`The difference is $\hat\Delta=0.053-0.050=0.003$ (0.3 percentage points). Arms are independent, so variances add: $\mathrm{SE}=\sqrt{\dfrac{0.05\times0.95}{40000}+\dfrac{0.053\times0.947}{40000}}=\sqrt{2.442\times10^{-6}}=0.001563$.`,
          String.raw`The 95% interval is $0.003\pm1.96\times0.001563=0.003\pm0.003063$, which is $[-0.00006,\,+0.00606]$. In percentage points this is $[-0.006,\,+0.606]$.`,
          "Zero sits just inside the interval. The matching test statistic is $z=0.003/0.001563=1.92$, with two-sided $p=0.055$. The interval and the test agree: not significant at 5%, but only barely.",
          String.raw`Relative lift: divide the point estimate and the endpoints by the control rate $0.05$. The lift is $+6\%$ with interval about $[-0.1\%,\,+12.1\%]$. The same data are consistent with a tiny loss and with a very large win.`,
          String.raw`Power check: the true effect that this experiment detects with 80% power is about $2.8\times0.001563=0.44$ points, so the test was underpowered for a 0.3 point effect (power about 48%). The interval already tells that story directly.`,
          "Recommendation: do not claim a win and do not claim no effect. Report the interval, and if a 6% lift is worth shipping, extend or rerun with a pre-planned larger sample (about 85,000 per arm for 80% power at this effect)."
        ],
        result: "The 95% interval for the CTR lift is about -0.006 to +0.606 percentage points (relative -0.1% to +12%), so the test is inconclusive rather than negative. An interval communicates both the plausible size of the effect and how much more data is needed, which a bare p-value of 0.055 does not."
      }
    ],
    takeaway: "The 95% refers to the procedure, not a probability that a fixed parameter lies in the already observed interval. For independent normal data with unknown variance, use the t critical value and sample standard deviation.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "What '95%' means and why the Wald interval undercovers",
        question: "Explain precisely what a 95% confidence interval promises. Then, for a true rate $p=0.1$ and $n=20$ trials, simulation shows the Wald interval covers $p$ only 87.6% of the time while Wilson covers 95.8%. Give an exact reason for most of the Wald failure.",
        hint: "Think about the repeated-sampling statement, and about what the Wald interval looks like when the observed count is zero. Compute $0.9^{20}$.",
        answer: [
          "The promise is about the procedure, not about one interval: if you repeat the experiment many times and build an interval each time, about 95% of those intervals contain the fixed true $p$. Any single computed interval either contains $p$ or it does not.",
          String.raw`For $n=20$, $p=0.1$ the chance of observing zero successes is $0.9^{20}=0.1216$. Then $\hat p=0$, the estimated standard error is $0$, and the Wald interval collapses to the single point $[0,0]$, which misses $p=0.1$.`,
          String.raw`That one event already costs 12.2 points of coverage, leaving at most $87.8\%$. A few other count values (for example 7 or more successes, where the lower end rises above 0.1) remove a little more, giving the simulated $87.6\%$.`,
          String.raw`The Wald interval uses $\hat p$ in the variance, which is unreliable when $n\hat p$ is small. Wilson never collapses because it plugs in the candidate $p$, and the exact interval is guaranteed at least 95%.`,
          String.raw`Practical rule: use Wilson (or exact) whenever $n\hat p$ or $n(1-\hat p)$ is below about 10, and never use Wald for rare events such as fraud or conversion rates near 0.`
        ]
      },
      {
        tag: "Real world · survey and measurement",
        title: "Sample size for a margin of error with clustered users",
        question: String.raw`A product team wants to estimate the share of users who enable a feature to within $\pm2$ percentage points at 95% confidence, using the worst-case $p=0.5$. Compute the sample size for simple random sampling, then for sampling 20 users from each of many companies with intra-cluster correlation 0.05.`,
        hint: String.raw`Solve $1.96\sqrt{p(1-p)/n}=0.02$ for $n$. For clusters, multiply by the design effect $1+(m-1)\rho$.`,
        answer: [
          String.raw`Margin of error: $1.96\sqrt{0.25/n}=0.02$, so $n=1.96^2\times0.25/0.02^2=3.8416\times0.25/0.0004=2401$ users.`,
          String.raw`Worst case matters because $p(1-p)$ is largest at $0.5$. If the true share is near 0.1 the same margin would need only $3.8416\times0.09/0.0004=864$ users.`,
          String.raw`Clustering: users inside one company resemble each other, so each extra user carries less independent information. The design effect is $\mathrm{DEFF}=1+(m-1)\rho=1+19\times0.05=1.95$.`,
          String.raw`The required sample becomes $2401\times1.95=4681.95\approx4{,}682$ users, which is $4682/20\approx235$ companies. Doubling the users per company would not help much, because beyond a point the number of clusters is what limits precision.`,
          "Ignoring the design effect would give a reported margin of 2 points that is really about 2.8 points (the margin grows by the square root of 1.95, about 1.4). This is the common error in survey and in-product experiments that randomize by group."
        ]
      },
      {
        tag: "Interview · experimentation",
        title: "The overlapping confidence interval trap",
        question: "Two variants have means 10.0 and 13.2 with standard error 1.0 each. Their 95% intervals overlap, so a colleague says the difference is not significant. Check this claim, and find the gap in standard errors needed for non-overlap versus for significance.",
        hint: String.raw`The standard error of a difference of independent estimates is $\sqrt{\mathrm{SE}_1^2+\mathrm{SE}_2^2}$, not $\mathrm{SE}_1+\mathrm{SE}_2$.`,
        answer: [
          String.raw`The intervals are $10\pm1.96=[8.04,\,11.96]$ and $13.2\pm1.96=[11.24,\,15.16]$. They overlap on $[11.24,\,11.96]$, as the colleague says.`,
          String.raw`The correct test uses the standard error of the difference: $\sqrt{1^2+1^2}=1.414$. Then $z=3.2/1.414=2.263$ and the two-sided $p=0.024$, which is significant at 5%.`,
          String.raw`General rule: intervals with equal standard errors $s$ do not overlap when the gap exceeds $2\times1.96s=3.92s$. A test is significant when the gap exceeds $1.96\sqrt2\,s=2.77s$. Any gap between $2.77s$ and $3.92s$ is significant with overlapping intervals.`,
          "So non-overlap is a sufficient but far from necessary condition for significance. It is a conservative check, with an effective false-positive rate of about 0.5% rather than 5%.",
          "The reverse is safe: if the intervals do not overlap, the difference is certainly significant. In reports, always show the interval of the difference itself."
        ]
      },
      {
        tag: "Real world · latency and small samples",
        title: "Small-n intervals: z versus t",
        question: "You time a new service call 5 times and get a mean of 120 ms with sample standard deviation 15 ms. Build the 95% interval with the normal critical value 1.96 and with the t critical value for 4 degrees of freedom (2.776). Which is right, and what coverage does each actually have?",
        hint: String.raw`The standard error is $s/\sqrt n=15/\sqrt5$. The t distribution accounts for the extra uncertainty from estimating $\sigma$.`,
        answer: [
          String.raw`The standard error is $15/\sqrt5=6.708$ ms.`,
          String.raw`The normal interval is $120\pm1.96\times6.708=120\pm13.15$, which is $[106.9,\,133.1]$.`,
          String.raw`The t interval is $120\pm2.776\times6.708=120\pm18.62$, which is $[101.4,\,138.6]$, about 42% wider.`,
          "The t interval is correct for normally distributed measurements. In simulation with $n=5$ the normal interval covers the true mean only about 87.7% of the time, while the t interval covers 94.9%, which is the nominal 95%.",
          "The gap shrinks quickly with $n$: the critical value is 2.093 at 19 degrees of freedom and approaches 1.96 beyond that. For heavy-tailed latencies, even the t interval can undercover at small $n$, so use a bootstrap on a log scale or a quantile-based interval."
        ]
      }
    ]
  },
  "c:hypothesis-tests-and-p-values": {
    intro: "A hypothesis test compares an observed statistic with what would happen under a null hypothesis, often no effect. The p-value is the probability under the null of a statistic at least as extreme as observed, using the prespecified tail or tails. The significance level α is the threshold for rejecting.",
    formula: String.raw`z_{\rm obs}=\frac{\hat\theta-\theta_0}{\operatorname{SE}_0(\hat\theta)},\qquad p_{\rm two-sided}=2[1-\Phi(|z_{\rm obs}|)]\quad\text{for a standard normal null statistic}`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Two-proportion z-test, step by step, and what the p-value is not",
        problem: "Two moderation models are audited on separate random samples of 1,000 posts each. Model A errs on 12.0% and model B on 9.5%. Run a two-sided two-proportion z-test at the 5% level, interpret the p-value correctly, and explain how it differs from an exact test.",
        steps: [
          String.raw`Hypotheses: $H_0:p_A=p_B$ versus $H_1:p_A\neq p_B$. The observed difference is $0.120-0.095=0.025$.`,
          String.raw`Under $H_0$ both arms share one rate, so pool it: $\hat p=\dfrac{120+95}{2000}=0.1075$. The null standard error is $\sqrt{0.1075\times0.8925\times\left(\tfrac1{1000}+\tfrac1{1000}\right)}=0.01385$.`,
          String.raw`The test statistic is $z=0.025/0.01385=1.805$. Two-sided $p=2\,P(Z>1.805)=0.0711$, which is above $0.05$, so we fail to reject.`,
          "Correct reading: if the two models truly had the same error rate, a gap of at least 2.5 points in either direction would appear in about 7.1% of audits. It is not the probability that the models are equal, and it is not the probability that the result is due to chance.",
          String.raw`Checks: the chi-square test on the $2\times2$ table gives the same $p=0.0711$, since $z^2=\chi^2$. Fisher's exact test, which conditions on the margins and is conservative, gives $p=0.083$.`,
          "Failing to reject is not evidence of equality. A 95% interval for the difference would run from about -0.002 to +0.052, so a 5-point gap in favor of B cannot be ruled out."
        ],
        result: "The z-statistic is 1.81 and the two-sided p-value is 0.071, so there is not enough evidence at the 5% level to say the error rates differ, although the data are also compatible with a gap of up to about 5 points. The p-value measures how surprising the data are under the null, nothing more."
      },
      {
        tag: "Real world · experimentation platform",
        title: "How peeking at an A/B test inflates the false-positive rate",
        problem: "A product manager checks a running A/B test every day and stops the moment $|z|>1.96$. There is truly no effect. Simulation with equal-sized looks shows the chance of ever declaring a winner. Explain the numbers and give two valid fixes.",
        steps: [
          "With a single pre-planned look, $P(|Z|>1.96)=0.05$ by construction, so the false-positive rate is 5%.",
          String.raw`With several looks, the statistics $Z_1,Z_2,\dots$ are correlated (each shares earlier data) but each look gives a fresh chance to cross the boundary. Simulated chance of at least one crossing under the null: 2 looks $0.082$, 5 looks $0.140$, 10 looks $0.194$, 20 looks $0.247$.`,
          "If instead you look many times but decide only at the final look, the rate stays about $0.049$. The inflation comes from stopping when the data look good, not from looking.",
          String.raw`Fix 1: a corrected boundary. Bonferroni over 5 looks uses $\alpha/5=0.01$ per look, so the critical value is $2.576$ instead of 1.96. This is valid but conservative, since the looks are positively correlated.`,
          "Fix 2: group-sequential or always-valid methods (O'Brien-Fleming style spending, or mixture sequential probability ratio tests). These use very strict boundaries early and close to 1.96 at the end, so they keep the overall 5% while allowing early stopping for big effects.",
          "Planning also helps: fix the sample size from a power calculation, run to the end for fixed-horizon tests, and record the stopping rule before launch."
        ],
        result: "Checking daily and stopping at the first significant result raises the real false-positive rate from 5% to about 14% with 5 looks and about 25% with 20 looks. Use a fixed horizon, or a sequential method designed for repeated looks, never an ad hoc stop."
      }
    ],
    takeaway: "A p-value is not the probability that the null is true. Failure to reject is not evidence of equivalence without an equivalence design.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "How much does p = 0.05 shift belief in the null?",
        question: String.raw`A test gives $p=0.05$. Using the minimum Bayes factor bound $\mathrm{BF}_{\min}=-e\,p\ln p$, compute the largest evidence against the null, and the posterior probability of the null with prior 0.5. Repeat for $p=0.03$ with a prior of 0.9 for the null, as in a field where most ideas fail.`,
        hint: String.raw`Posterior odds equal prior odds times the Bayes factor. Convert odds to a probability with $\text{odds}/(1+\text{odds})$.`,
        answer: [
          String.raw`For $p=0.05$: $\ln0.05=-2.996$, so $\mathrm{BF}_{\min}=e\times0.05\times2.996=0.407$. That is the most favorable case for the alternative.`,
          "With prior probability 0.5 the prior odds are 1, so posterior odds of the null are $0.407$, giving a probability of $0.407/1.407=0.289$. Even in the best case about 29% of the posterior mass is still on the null.",
          String.raw`For $p=0.03$: $\ln0.03=-3.507$ and $\mathrm{BF}_{\min}=e\times0.03\times3.507=0.286$. With a null prior of 0.9 the prior odds are 9, so posterior odds are $9\times0.286=2.57$, a probability of $0.72$.`,
          "So a \"significant\" result with $p=0.03$ can still leave a 72% chance that the null is true when real effects are rare. This is why $p<0.05$ is weak evidence on its own, and why replication rates in noisy fields are low.",
          "To reach a 5% posterior chance of the null with prior 0.5, you need about $p=0.0034$. The bound is a rough calibration for the best-case alternative, not an exact posterior."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "One-sided versus two-sided tests",
        question: "A test statistic comes out at $z=1.8$. Give the one-sided and two-sided p-values. A colleague says to use the one-sided test because you only care about improvements. When is that legitimate, and what does it cost?",
        hint: "$P(Z>1.8)=0.0359$. The two-sided p-value doubles it for a symmetric null distribution.",
        answer: [
          String.raw`One-sided: $P(Z>1.8)=0.0359$. Two-sided: $2\times0.0359=0.0719$. At the 5% level the one-sided result is significant and the two-sided result is not.`,
          "The one-sided test is legitimate only if the direction was fixed before seeing data, and an effect in the opposite direction would lead to the same decision as no effect. Example: a non-inferiority or a pure \"ship only if better\" rule that was registered in advance.",
          "Choosing the side after seeing $z>0$ is cheating: it doubles the true false-positive rate to about 10%, since you would have used the other tail had $z$ been negative.",
          "Cost of one-sided tests: they have no power against effects in the wrong direction, so a harmful change goes undetected by design. For product launches a significant regression usually matters, so most platforms default to two-sided tests.",
          "A cleaner way to get the same power is to keep the two-sided test with a slightly larger sample, or report a one-sided confidence bound that is stated in the pre-registration."
        ]
      },
      {
        tag: "Real world · quant research",
        title: "Is a Sharpe ratio of 0.8 over five years significant?",
        question: "A strategy has an annualized Sharpe ratio of 0.8 over 5 years of returns. Treating returns as roughly independent, compute the t-statistic and the one- and two-sided p-values, then the Sharpe ratio needed for $p<0.05$ (two-sided) at 5 years and at 1 year.",
        hint: String.raw`The t-statistic of the mean return is approximately $\mathrm{SR}\times\sqrt{T}$ with $T$ in years. Use the normal approximation.`,
        answer: [
          String.raw`$t\approx0.8\times\sqrt5=0.8\times2.236=1.789$.`,
          "Using the normal approximation gives two-sided $p=0.0736$ and one-sided $p=0.0368$. The t distribution with 59 degrees of freedom (5 years of monthly data) is slightly more conservative: $p=0.0787$ two-sided and $0.0394$ one-sided.",
          String.raw`Needed Sharpe: $\mathrm{SR}=1.96/\sqrt T$. For 5 years that is $1.96/2.236=0.877$. For 1 year it is $1.96$.`,
          "So 0.8 is not significant on a two-sided basis, and a typical one-year Sharpe below about 2 is statistically indistinguishable from zero. Long samples matter far more than they look.",
          "Caveats: serial correlation and fat tails widen the real uncertainty, and if this strategy was picked from many candidates the effective threshold is far higher (see multiple comparisons)."
        ]
      },
      {
        tag: "Interview · experimentation",
        title: "Statistically significant but practically irrelevant",
        question: "An experiment has 10 million users per arm with baseline conversion 10.00%. Treatment shows 10.05%. Compute the z-statistic, p-value and 95% interval of the absolute difference. Then find what relative lift of 0.1% and 0.2% would give, and decide whether to ship.",
        hint: String.raw`The standard error is $\sqrt{(0.1\times0.9+0.1005\times0.8995)/10^7}=0.0001343$. A 0.1% relative lift on 10% is 0.0001.`,
        answer: [
          String.raw`The difference is $0.0005$ and $\mathrm{SE}=0.0001343$, so $z=0.0005/0.0001343=3.72$ and the two-sided $p=0.0002$.`,
          String.raw`The 95% interval is $0.0005\pm1.96\times0.0001343=[0.00024,\,0.00076]$, so the absolute gain is between 0.024 and 0.076 percentage points, a relative lift of 0.24% to 0.76% over the baseline.`,
          "For comparison, a relative lift of 0.1% (absolute 0.0001) gives $z=0.745$, $p=0.456$, and a relative lift of 0.2% gives $z=1.49$, $p=0.136$. This sample can only reliably detect effects above about 0.26% relative.",
          "The result is clearly real but tiny. Whether to ship depends on cost, not on $p$: at 100 million users and a margin of 5 dollars per conversion, a 0.05 point lift is worth about 250,000 dollars per period, but if the change adds latency, maintenance or risk, it may not be worth it.",
          "General lesson: with huge samples every non-zero effect becomes significant, so decisions should be driven by the confidence interval of the effect size against a minimum effect that matters, set before the experiment."
        ]
      }
    ]
  },
  "c:type-i-and-ii-errors-and-statistical-power": {
    intro: "A Type I error is rejecting a true null hypothesis; a Type II error is failing to reject at a particular alternative. Power is the probability of rejecting at that alternative, so it depends on the effect size, noise, sample size and rejection rule.",
    formula: String.raw`\alpha=P(\text{reject}\mid H_0),\qquad \beta(\theta)=P_\theta(\text{do not reject}),\qquad \operatorname{Power}(\theta)=1-\beta(\theta)`,
    visual: {kind:"plot",x:"True effect in standard-error units",y:"Rejection probability",series:[{label:"One-sided z-test, α = 0.05",points:[[0,0.05],[0.5,0.126],[1,0.2595],[1.5,0.4424],[2,0.6388],[2.5,0.8038],[3,0.9123],[4,0.9907]]}],caption:"With a fixed upper cutoff of 1.645, a larger true shift makes the statistic more likely to exceed the cutoff."},
    examples: [
      {
        tag: "Interview · experimentation",
        title: "Sample size and a power curve for a 10% to 11% conversion lift",
        problem: String.raw`Baseline conversion is 10% and the smallest lift worth detecting is 1 percentage point (to 11%). Using a two-sided test at $\alpha=0.05$ and power 80%, compute the sample size per arm. Then find the power if you only collect 10,000 or 20,000 users per arm.`,
        steps: [
          String.raw`For two proportions, $n=\dfrac{(z_{1-\alpha/2}+z_{1-\beta})^2\,[p_1(1-p_1)+p_2(1-p_2)]}{(p_2-p_1)^2}$. Here $z_{0.975}=1.96$ and $z_{0.80}=0.8416$, so $(1.96+0.8416)^2=7.849$.`,
          String.raw`The variance term is $0.1\times0.9+0.11\times0.89=0.09+0.0979=0.1879$ and $(p_2-p_1)^2=0.0001$.`,
          String.raw`So $n=7.849\times0.1879/0.0001\approx14{,}750$ users per arm, or about 29,500 in total. Intuition: the numerator is how noisy the difference is, the denominator is how big the signal is, and the factor 7.849 is the price of controlling both error types at once.`,
          String.raw`Power at $n=10{,}000$: $\mathrm{SE}=\sqrt{0.1879/10000}=0.004335$, so the effect is $\Delta/\mathrm{SE}=2.307$ standard errors. Power is $\Phi(2.307-1.96)=\Phi(0.347)=0.636$.`,
          String.raw`Power at $n=20{,}000$: $\mathrm{SE}=0.003065$, effect $=3.262$ standard errors, power $=\Phi(3.262-1.96)=\Phi(1.302)=0.904$.`,
          "Notice the shape: power rises steeply and then flattens. Doubling from 10,000 to 20,000 buys 27 points of power, while the next 10,000 users (to 30,000) lift it only from 90% to 98%."
        ],
        result: "About 14,750 users per arm are needed for 80% power to detect a 10% to 11% lift. With 10,000 per arm, the same real lift would be missed 36% of the time (power 0.64), which is why underpowered tests mostly produce inconclusive results."
      },
      {
        tag: "Real world · experimentation platform",
        title: "Minimum detectable effect, tiny lifts, and CUPED to shorten a test",
        problem: String.raw`Revenue per user has standard deviation 40 dollars and the team wants to detect a 0.50 dollar lift ($\alpha=0.05$, power 80%, two-sided). Compute the sample size per arm, the size after CUPED with a pre-period correlation of 0.6, and the test duration at 20,000 users per arm per day.`,
        steps: [
          String.raw`For a difference in means with equal arms, $n=\dfrac{2\,(z_{1-\alpha/2}+z_{1-\beta})^2\,\sigma^2}{\Delta^2}=\dfrac{2\times7.849\times1600}{0.25}=100{,}467$ per arm.`,
          "Duration: $100{,}467/20{,}000=5.02$ days. In practice round up to full weeks (14 days here) to cover weekday and weekend behavior.",
          String.raw`CUPED adjusts the outcome by a pre-experiment covariate, which shrinks the variance by a factor $1-\rho^2=1-0.36=0.64$. The sample size shrinks by the same factor: $100{,}467\times0.64=64{,}299$ per arm.`,
          "Duration drops to $64{,}299/20{,}000=3.2$ days. A variance reduction of 36% is equivalent to collecting 56% more data for free, since $1/0.64=1.5625$.",
          String.raw`The reverse view, the minimum detectable effect, is $\mathrm{MDE}=2.8016\times\sigma\sqrt{2/n}$. With $n=100{,}467$ this recovers $0.50$ dollars, and with CUPED at the same $n$ it falls to $0.50\times\sqrt{0.64}=0.40$ dollars.`,
          "Check realism: if the lift is skewed by a few big spenders the outcome is not normal. Winsorize or use a log transform, and verify the variance on pre-experiment data before fixing the sample size."
        ],
        result: "Detecting a 0.50 dollar lift needs about 100,000 users per arm (5 days of traffic here), and CUPED with correlation 0.6 cuts this to about 64,000 per arm (3.2 days). Sample size scales with variance over effect squared, so halving the detectable effect costs four times the data."
      }
    ],
    takeaway: "There is no single power value without specifying an alternative. Making the rejection rule stricter generally reduces power unless you collect more information.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Trading Type I against Type II errors",
        question: String.raw`An experiment's effect is 2.8016 standard errors, so at $\alpha=0.05$ (two-sided) its power is 80%. Compute the power at $\alpha=0.01$ and at $\alpha=0.10$. What does that say about the trade-off, and how should the choice of $\alpha$ be set?`,
        hint: String.raw`Power is approximately $\Phi(\delta-z_{1-\alpha/2})$ where $\delta$ is the effect in standard errors.`,
        answer: [
          String.raw`At $\alpha=0.05$: $z=1.96$, power $=\Phi(2.8016-1.96)=\Phi(0.8416)=0.80$.`,
          String.raw`At $\alpha=0.01$: $z=2.576$, power $=\Phi(2.8016-2.576)=\Phi(0.2256)=0.589$. Being five times stricter on false positives costs 21 points of power.`,
          String.raw`At $\alpha=0.10$: $z=1.645$, power $=\Phi(2.8016-1.645)=\Phi(1.157)=0.876$. Being more lenient gains only 7.6 points.`,
          String.raw`For a fixed sample size, lowering $\alpha$ raises $\beta$. Only more data (or a lower-variance metric) can reduce both at once.`,
          String.raw`Choose $\alpha$ from the cost of each error: a launch that is cheap to roll back and easy to reverse can tolerate $\alpha=0.1$, while a one-way irreversible change, or a claim sent to regulators, deserves $\alpha=0.01$ or lower. Keep the decision rule fixed before the data arrive.`
        ]
      },
      {
        tag: "Interview · statistics",
        title: "The winner's curse in underpowered experiments",
        question: "Suppose the true effect is 1 standard error of the estimator (power at 5% is only 17%). Of the experiments that reach significance, what is the average estimated effect, what share has the wrong sign, and what does this mean for reported results? Contrast with a true effect of 2.8 standard errors.",
        hint: String.raw`The estimate is $\hat\delta\sim N(1,1)$ in standard-error units. Significant means $|\hat\delta|>1.96$. Simulation gives the conditional mean $2.45$.`,
        answer: [
          String.raw`Power: $P(\hat\delta>1.96)+P(\hat\delta<-1.96)=P(Z>0.96)+P(Z<-2.96)=0.1685+0.0015=0.170$.`,
          "Conditional on significance, the average estimate is about $2.45$ standard errors, which is $2.45$ times the truth. Significance filters for the lucky draws, so published or launched effects are inflated (the winner's curse).",
          String.raw`The wrong-sign share is $0.0015/0.170\approx0.9\%$ of significant results. In extremely underpowered studies this "Type S" error grows much larger.`,
          "With a true effect of 2.8 standard errors (power 80%), the mean of significant estimates is about 3.15, an exaggeration of only 12%. At a true effect of 2 standard errors (power 52%) it is 2.77, an exaggeration of 39%.",
          "Consequences: forecasts of the lift from a launched winner (the value a PM puts in a plan) are biased upward, especially from small or underpowered tests. Use shrinkage, replicate, or run a holdout after launch to measure the real effect."
        ]
      },
      {
        tag: "Real world · allocation",
        title: "The price of unequal traffic splits",
        question: "A balanced test needs 14,751 users per arm (29,502 in total). Your risk team insists on sending only 20% of traffic to the new variant, or only 10% in a cautious rollout. How many total users are needed for the same power, and why?",
        hint: String.raw`The variance of the difference is proportional to $\tfrac1f+\tfrac1{1-f}=\tfrac1{f(1-f)}$ where $f$ is the treatment share. Compare with $f=0.5$.`,
        answer: [
          String.raw`The variance factor is $1/\big(f(1-f)\big)$, which is 4 for $f=0.5$. The total sample inflation relative to a balanced test is therefore $\dfrac{1}{4f(1-f)}$.`,
          String.raw`For an 80/20 split: $1/(4\times0.2\times0.8)=1/0.64=1.5625$, so the total becomes $29{,}502\times1.5625\approx46{,}097$ users, of which 9,219 are in treatment.`,
          String.raw`For a 90/10 split: $1/(4\times0.1\times0.9)=1/0.36=2.778$, so the total is $29{,}502\times2.778\approx81{,}950$ users, of which 8,195 are in treatment.`,
          String.raw`The smaller arm dominates the standard error, because $\mathrm{Var}=\sigma^2(\tfrac1{n_T}+\tfrac1{n_C})$ is limited by the small group. Extra control users help less and less.`,
          "So cautious ramps pay roughly 1.6 to 2.8 times the traffic or run proportionally longer for the same sensitivity. Typical practice: ramp with small shares for safety checks, then run the powered decision test at 50/50."
        ]
      },
      {
        tag: "Real world · planning",
        title: "Detecting a very small effect, and the minimum detectable effect",
        question: String.raw`Baseline conversion is 5%. How many users per arm are needed to detect an increase to 5.05% (a 1% relative lift) with 80% power at $\alpha=0.05$? Separately, with 50,000 users per arm and a baseline of 4%, what is the minimum detectable effect?`,
        hint: String.raw`Use the same formula with $(1.96+0.8416)^2=7.849$. For the MDE, $\mathrm{MDE}=2.8016\sqrt{2p(1-p)/n}$.`,
        answer: [
          String.raw`The variance term is $0.05\times0.95+0.0505\times0.9495=0.0475+0.04795=0.09545$ and the squared effect is $0.0005^2=2.5\times10^{-7}$.`,
          String.raw`So $n=7.849\times0.09545/(2.5\times10^{-7})\approx3.0$ million users per arm. A 1% relative lift on a 5% baseline is very expensive to detect.`,
          String.raw`MDE with 50,000 per arm and $p=0.04$: $\mathrm{SE}=\sqrt{2\times0.04\times0.96/50000}=0.001239$, so $\mathrm{MDE}=2.8016\times0.001239=0.00347$.`,
          "That is 0.347 percentage points, which is 8.7% relative to a 4% baseline. Anything smaller than this is likely to be missed.",
          "Use the MDE as the planning conversation: ask the business 'what is the smallest lift that justifies shipping', and if it is below the MDE, either accept a longer test, a variance-reduction method, or reject the experiment as not worth running."
        ]
      }
    ]
  },
  "c:the-bootstrap": {
    intro: "The nonparametric bootstrap treats the observed sample as a stand-in for the population. Repeatedly draw samples of the original size with replacement, calculate the statistic on each, and use the distribution of replicates to estimate uncertainty.",
    formula: String.raw`T_b^*=T(X_{b,1}^*,\ldots,X_{b,n}^*),\qquad \widehat{\operatorname{SE}}_{\rm boot}=\sqrt{\frac1{B-1}\sum_{b=1}^B(T_b^*-\bar T^*)^2}`,
    visual: {kind:"flow",steps:["Start from observed units","Draw n units with replacement","Recompute statistic","Repeat and summarize spread"],caption:"Repeated units are intentional: they let resamples differ even though each one has the original sample size."},
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Why a bootstrap sample contains only 63.2% of the data, and out-of-bag evaluation",
        problem: "You draw a bootstrap sample of size $n$ with replacement from $n$ rows. Derive the chance that a given row is left out, then the expected fraction of distinct rows, evaluate it for $n=5,10,100$, and explain how random forests use this for out-of-bag (OOB) error.",
        steps: [
          String.raw`One draw misses a given row with probability $1-\frac1n$. All $n$ draws miss it with probability $\left(1-\frac1n\right)^n$, because draws are independent.`,
          "As $n$ grows this tends to $e^{-1}=0.3679$, so a row is left out about 36.8% of the time and included at least once with probability $1-e^{-1}=0.632$.",
          "The expected fraction of distinct rows is $1-(1-1/n)^n$. For $n=5$ it is $0.672$, for $n=10$ it is $0.651$ and for $n=100$ it is $0.634$. It converges quickly to 0.632 from above.",
          "The sample still has $n$ rows, so about 36.8% of those are duplicates of other rows. The number of copies of a given row is approximately Poisson with mean 1, which is why bootstrap sums behave like Poisson-weighted sums.",
          String.raw`OOB error: in a random forest of $B=500$ trees, a given row is held out of about $0.368\times500\approx184$ trees. Predicting that row with only those 184 trees, and averaging the errors over all rows, gives a nearly unbiased validation estimate with no separate hold-out set.`,
          "Caveat: OOB uses 63.2% unique rows per tree, so each tree is trained on slightly less data than the full set, making the estimate slightly pessimistic. It is still very close to 10-fold cross-validation in practice."
        ],
        result: String.raw`A bootstrap sample holds about 63.2% distinct rows and leaves out 36.8%, since $(1-1/n)^n\to e^{-1}$. Those left-out rows give each tree a free validation set, so a random forest can report an honest error estimate without any extra split.`
      },
      {
        tag: "Real world · model evaluation",
        title: "Bootstrap confidence interval for an F1 score",
        problem: "A fraud classifier is evaluated on 2,000 transactions: TP = 39, FP = 15, FN = 21, TN = 1,925. Compute precision, recall and F1, then explain how to bootstrap a 95% confidence interval for F1, and interpret a 10,000-replicate result with percentile interval $[0.577,0.777]$.",
        steps: [
          String.raw`Precision $=39/(39+15)=0.722$ and recall $=39/(39+21)=0.650$. F1 is their harmonic mean: $\mathrm{F1}=\dfrac{2\,\mathrm{TP}}{2\,\mathrm{TP}+\mathrm{FP}+\mathrm{FN}}=\dfrac{78}{78+15+21}=0.684$.`,
          "There is no simple closed-form standard error for F1 because it is a ratio of random counts. The bootstrap avoids that: resample the 2,000 transactions with replacement, recompute TP, FP, FN, and F1, and repeat.",
          "After $B=10{,}000$ replicates the mean F1 is $0.682$ and the standard deviation (the bootstrap standard error) is $0.0511$.",
          String.raw`Percentile interval: take the 2.5th and 97.5th percentiles of the replicates, which gives $[0.577,\,0.777]$. A normal-approximation interval $0.684\pm1.96\times0.0511$ gives $[0.584,\,0.784]$, very similar.`,
          "The interval is wide because there are only 60 actual fraud cases: F1 depends on those 60 rows, so its noise is controlled by the number of positives, not by the 2,000 total.",
          "So the point estimate of 0.684 could plausibly be anywhere from about 0.58 to 0.78, and two models that differ by 0.03 in F1 on this test set cannot be told apart without a paired comparison."
        ],
        result: "F1 is 0.684 with a 95% bootstrap interval of roughly 0.58 to 0.78, which is wide because only 60 positives drive the metric. Bootstrapping works for any statistic you can compute from the data, including those with no formula for the standard error."
      }
    ],
    takeaway: "Resample independent units, not arbitrary rows. For correlated observations within users, resample users as clusters; simple resampling can also be unreliable with tiny samples or extreme-value statistics.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Where the bootstrap fails: the sample maximum",
        question: "You have $n=100$ iid observations and want a confidence interval for the population maximum of a distribution with a bounded range. Show that the bootstrap distribution of the sample maximum has a large point mass at the observed maximum, and explain why the bootstrap interval is therefore invalid.",
        hint: "The bootstrap maximum equals the observed maximum whenever the observed maximum appears at least once in the resample. That probability is $1-(1-1/n)^n$.",
        answer: [
          "The resample's maximum equals the original maximum exactly when that one row is drawn at least once. By the same calculation as the 63.2% rule, $P=1-(1-1/100)^{100}=0.634$.",
          "So 63.4% of the bootstrap maxima are identical to the observed maximum. The bootstrap distribution is a discrete spike plus a thin tail below, and it can never exceed the observed maximum.",
          "The true sampling distribution of the maximum is continuous and, in contrast to the bootstrap, the population maximum can lie above any sample value. Therefore a percentile interval never extends beyond the observed maximum and almost surely does not cover a population maximum that is larger.",
          "The underlying reason is that the bootstrap needs the statistic to be smooth in the empirical distribution. Extremes, and also the minimum, the number of distinct values and other boundary statistics are not smooth enough.",
          String.raw`Remedies: use extreme-value theory, a parametric bootstrap that samples from a fitted model, or the m-out-of-n bootstrap with $m\ll n$. For tail risk in finance (such as a 99.9% quantile), the same warning applies.`
        ]
      },
      {
        tag: "Real world · A/B testing",
        title: "A naive bootstrap understates uncertainty with clustered data",
        question: String.raw`Data: 100 users with 20 sessions each. Session values have a user effect with variance $\tau^2=1$ plus session noise with variance $\sigma^2=4$. Compute the true standard error of the overall mean, the naive iid standard error, and explain why a naive bootstrap over sessions fails while a user-level (cluster) bootstrap works.`,
        hint: String.raw`The variance of the grand mean is $\tau^2/G+\sigma^2/(Gm)$ for $G$ users and $m$ sessions each. A naive iid analysis treats all 2,000 sessions as independent with total variance $\tau^2+\sigma^2$.`,
        answer: [
          String.raw`The true variance of the grand mean is $\tau^2/100+\sigma^2/2000=0.01+0.002=0.012$, so $\mathrm{SE}=0.1095$.`,
          String.raw`The naive iid standard error is $\sqrt{(1+4)/2000}=0.05$. It is $0.1095/0.05=2.19$ times too small, which would make confidence intervals 2.2 times too narrow.`,
          "A session-level bootstrap resamples sessions independently, which is exactly the iid assumption, so it reproduces the naive answer: simulation gives a bootstrap SE of about $0.0499$. It cannot see the user structure.",
          "The cluster bootstrap resamples whole users (with all their sessions) with replacement. The user effects are then resampled as units, so the user-level variance is preserved. Simulation gives about $0.1089$, matching the true $0.1095$.",
          "Rule: resample at the level of the independent unit, which is the randomization unit in an experiment (usually the user). The same applies to repeated measures, time-series blocks (use a block bootstrap) and grouped cross-validation."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "How many bootstrap replicates are enough?",
        question: String.raw`Approximately, the relative standard error of a bootstrap standard-error estimate with $B$ replicates is $1/\sqrt{2B}$. Evaluate it for $B=100,200,1000,10000$. How many replicates would you use for a standard error, and for a 95% percentile interval, and why?`,
        hint: "For a 95% percentile interval you need the 2.5th and 97.5th percentiles, which depend on only a few tail replicates.",
        answer: [
          String.raw`The relative error is $1/\sqrt{2B}$: $B=100$ gives $7.1\%$, $B=200$ gives $5.0\%$, $B=1000$ gives $2.2\%$ and $B=10000$ gives $0.7\%$. A simulation at $B=200$ gave 4.9%, in line with the formula.`,
          "For a standard error, 200 replicates (error about 5%) is typically enough, since a 5% error in the standard error changes interval widths by only 5%.",
          "For a percentile interval, the 2.5th percentile with $B=1000$ is the 25th ordered value, so only about 25 replicates determine each endpoint, giving noisy ends. Use at least $B=1000$, and preferably 5,000 to 10,000.",
          "Bias-corrected methods (BCa) and the bootstrap-t need even more care. In every case, increasing $B$ only reduces Monte Carlo error. It cannot fix the sampling error from having only $n$ observations.",
          "Cheap check: run the whole bootstrap twice with different seeds, and increase $B$ until the two interval endpoints agree to the precision you need to report."
        ]
      }
    ]
  },
  "c:paired-tests-for-comparing-models": {
    intro: "When models are evaluated on the same examples, the scores are paired. Form a per-example difference and test its mean against zero. The comparison removes much of the variation from examples that are difficult or easy for both models. For binary correctness, a paired exact test can instead count the two kinds of disagreement.",
    formula: String.raw`d_i=s_{B,i}-s_{A,i},\qquad t=\frac{\bar d}{s_d/\sqrt n}\quad\text{under a zero-mean null with independent normal differences}`,
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Paired t-test on 10-fold cross-validation scores, and why unpaired fails",
        problem: "Models A and B are evaluated on the same 10 cross-validation folds. A scores .842, .851, .838, .860, .847, .855, .849, .844, .858, .852 and B scores .851, .858, .839, .871, .850, .866, .855, .848, .869, .857. Test whether B is better, with a paired and an unpaired t-test, and explain the difference.",
        steps: [
          String.raw`Per-fold differences $d_i=B_i-A_i$ are $.009,.007,.001,.011,.003,.011,.006,.004,.011,.005$. Their mean is $\bar d=0.0068$ and their standard deviation is $s_d=0.003615$.`,
          String.raw`Paired t-test: $\mathrm{SE}=s_d/\sqrt{10}=0.001143$, so $t=0.0068/0.001143=5.95$ with 9 degrees of freedom and two-sided $p=0.0002$. The 95% interval is $0.0068\pm2.262\times0.001143=[0.0042,\,0.0094]$.`,
          String.raw`Unpaired t-test: the fold-to-fold standard deviations are $0.00704$ for A and $0.01007$ for B, so $\mathrm{SE}=\sqrt{(0.00704^2+0.01007^2)/10}=0.003886$ and $t=0.0068/0.003886=1.75$, with $p=0.097$ (not significant).`,
          String.raw`Why they differ: some folds are easy and some are hard for both models, so the scores are strongly correlated across folds ($\rho=0.972$). The variance of the difference is $\sigma_A^2+\sigma_B^2-2\rho\sigma_A\sigma_B$, and the large positive covariance cancels most of the fold difficulty. Pairing removes that nuisance variation.`,
          String.raw`Nonparametric check: B beats A in all 10 folds, so the sign test gives $p=2\times0.5^{10}=0.00195$, matching the Wilcoxon signed-rank $p=0.00195$.`,
          "Caveat: the 10 fold scores share training data, so they are not independent and the paired t-test is optimistic. For a rigorous claim, apply the corrected resampled t-test described in the practice section, or repeat with different seeds."
        ],
        result: "The paired t-test gives $t=5.95$ and $p=0.0002$, with B better by 0.68 points (95% interval 0.42 to 0.94). The unpaired test would give $p=0.097$ and miss it, because pairing removes the large shared variation between easy and hard folds."
      },
      {
        tag: "Real world · model evaluation",
        title: "McNemar's test on one shared test set",
        problem: "Two spam classifiers are run on the same 5,000 emails. A is right and B is wrong on 120 emails, B is right and A is wrong on 90 emails, and they agree on the rest. Test whether the models differ, with and without continuity correction, and compare with the exact test.",
        steps: [
          "Only the discordant emails carry information about which model is better. Call the counts $b=120$ (A right only) and $c=90$ (B right only). The accuracy gap is $(120-90)/5000=0.6$ percentage points in favor of A.",
          String.raw`Under $H_0$ the two models are equally likely to win a disagreement, so $b\sim\mathrm{Binomial}(b+c,\tfrac12)$ with $b+c=210$. The mean is 105 and the standard deviation is $\sqrt{210/4}=7.246$.`,
          String.raw`McNemar's statistic is $\chi^2=\dfrac{(b-c)^2}{b+c}=\dfrac{30^2}{210}=4.286$ with 1 degree of freedom, so $p=0.0384$. In z form that is $z=2.07$.`,
          String.raw`With the continuity correction, $\chi^2=\dfrac{(|b-c|-1)^2}{b+c}=\dfrac{29^2}{210}=4.005$, and $p=0.0454$. The exact two-sided binomial test gives $p=0.0451$, so the corrected version is the better approximation.`,
          "The 4,700 emails where both models agree are irrelevant. This is why the test is powerful: it ignores the shared easy cases and looks only at the 210 disagreements.",
          "Report the paired difference with an interval, not just the p-value: a 0.6 point accuracy gap from only 210 disagreements is borderline and its interval almost touches zero."
        ],
        result: "McNemar's test gives $p=0.038$ (0.045 with continuity correction and 0.045 exact), so classifier A is better by 0.6 points at the 5% level, but the evidence is thin. The result rests only on the 210 emails where the models disagree."
      }
    ],
    takeaway: "Analyzing models as if they ran on separate examples loses the pairing. If examples repeat users or share groups, account for that dependence as well.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Why pairing helps: the variance of a difference",
        question: String.raw`Two models have per-fold score standard deviation $\sigma$ each and correlation $\rho$ across folds. Derive the standard deviation of the paired difference, compare it with the unpaired case, and evaluate it for $\rho=0.8$ and $\rho=0.5$. Check against the earlier cross-validation example.`,
        hint: String.raw`$\mathrm{Var}(A-B)=\mathrm{Var}(A)+\mathrm{Var}(B)-2\,\mathrm{Cov}(A,B)$. Unpaired analysis ignores the covariance term.`,
        answer: [
          String.raw`With equal variances, $\mathrm{Var}(d)=\sigma^2+\sigma^2-2\rho\sigma^2=2\sigma^2(1-\rho)$. The paired standard deviation is $\sigma\sqrt{2(1-\rho)}$.`,
          String.raw`The unpaired analysis effectively uses $\rho=0$ and has standard deviation $\sigma\sqrt2$. So the paired standard error is smaller by a factor $\sqrt{1-\rho}$.`,
          String.raw`For $\rho=0.8$: paired sd $=0.632\sigma$, unpaired $=1.414\sigma$, a ratio of $0.447$. The t-statistic is $2.24$ times larger, equivalent to having $1/(1-\rho)=5$ times as many folds. For $\rho=0.5$: paired sd $=1.0\sigma$ and the ratio is $0.707$, equivalent to twice the data.`,
          String.raw`Check: with $\sigma_A=0.00704$, $\sigma_B=0.01007$ and $\rho=0.972$, the formula $\sqrt{\sigma_A^2+\sigma_B^2-2\rho\sigma_A\sigma_B}=0.00363$, matching the observed $s_d=0.003615$.`,
          String.raw`Pairing never hurts much when the correlation is positive. If $\rho$ were negative, pairing would increase the variance, but for two models evaluated on the same data it is almost always strongly positive.`
        ]
      },
      {
        tag: "Real world · model evaluation",
        title: "The same accuracy gap with very different evidence",
        question: "Models X and Y are compared on 10,000 examples. In both of two scenarios X beats Y by 40 examples. In scenario 1 the disagreements are $b=220$ versus $c=180$. In scenario 2 they are $b=770$ versus $c=730$. Compute McNemar's z and p for each and explain the lesson.",
        hint: String.raw`Use $z=(b-c)/\sqrt{b+c}$ and the normal approximation to the binomial split of discordant pairs.`,
        answer: [
          String.raw`Scenario 1: $z=(220-180)/\sqrt{400}=40/20=2.0$, so two-sided $p=0.0455$ (exact binomial $p=0.051$).`,
          String.raw`Scenario 2: $z=(770-730)/\sqrt{1500}=40/38.73=1.033$, so $p=0.302$ (exact $p=0.314$). The accuracy gap is identical, 0.4 percentage points.`,
          "The test depends on the size of the gap relative to the number of disagreements. When the models disagree a lot (1,500 emails), a gap of 40 is easily produced by chance. When they rarely disagree (400), the same gap is a lopsided split.",
          "This is the core reason to use a paired test and to log the disagreement count: two models with 95% accuracy that are nearly identical can be compared sharply, while two very different models with the same accuracy tell you almost nothing.",
          "Note the borderline case: scenario 1 has $p=0.0455$ by the normal approximation but exact $p=0.051$. Use the exact test when $b+c$ is below about 25, and report the interval for the accuracy difference."
        ]
      },
      {
        tag: "Interview · machine learning",
        title: "Nadeau-Bengio correction for overlapping training sets",
        question: String.raw`In 10-fold cross-validation on $n=1000$ examples, the mean paired difference is 0.8 points and the standard deviation of fold differences is 1.0 points. Compute the naive paired t-test, then the corrected resampled t-test, where the variance factor is $1/k+n_{\text{test}}/n_{\text{train}}$ instead of $1/k$.`,
        hint: String.raw`Each fold has 100 test and 900 training examples. The naive variance of the mean is $s^2/k$. The corrected one is $s^2\left(\tfrac1k+\tfrac{n_{\text{test}}}{n_{\text{train}}}\right)$.`,
        answer: [
          String.raw`Naive: $\mathrm{SE}=1.0/\sqrt{10}=0.316$, so $t=0.8/0.316=2.53$ with 9 degrees of freedom and two-sided $p=0.032$.`,
          String.raw`Correction factor: $\dfrac1k+\dfrac{n_{\text{test}}}{n_{\text{train}}}=0.1+\dfrac{100}{900}=0.2111$. This is $2.11$ times the naive factor of $0.1$.`,
          String.raw`Corrected: $\mathrm{SE}=1.0\times\sqrt{0.2111}=0.4595$, so $t=0.8/0.4595=1.741$ and $p=0.116$, no longer significant.`,
          "Reason: the 10 training sets overlap by about 89%, so fold scores are positively correlated, and averaging them reduces variance far less than for independent samples. The naive variance understates the true variance of the cross-validation mean, and test-set sampling noise is also counted only once.",
          "Use this correction (or repeated k-fold with a corrected test, or McNemar on a single held-out set) whenever a model-comparison claim goes into a paper or a launch decision. A naive t-test on CV folds is a common source of false positive claims."
        ]
      }
    ]
  },
  "c:multiple-comparisons": {
    intro: "If you test many hypotheses, you have more opportunities for a false alarm. The family-wise error rate is the probability of at least one false rejection in the family. Bonferroni controls it by dividing the allowed error by the number of tests, even when the tests are dependent.",
    formula: String.raw`P(\text{at least one false rejection})\le\sum_{i\in H_0}P(\text{reject }H_i)\le m(\alpha/m)=\alpha`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Bonferroni, Holm and Benjamini-Hochberg on ten p-values",
        problem: "A team tests 10 features for association with churn and gets sorted p-values .001, .004, .008, .012, .019, .024, .031, .042, .20, .74. At overall level 0.05, how many discoveries does each of Bonferroni, Holm and Benjamini-Hochberg (q = 0.05) make, and what does each control?",
        steps: [
          "First the problem: with 20 independent null tests at 5%, the chance of at least one false positive is $1-0.95^{20}=0.642$. Testing many hypotheses at an unadjusted level guarantees spurious findings.",
          String.raw`Bonferroni: reject when $p\le\alpha/m=0.05/10=0.005$. Only $.001$ and $.004$ qualify, so 2 discoveries. This controls the family-wise error rate (the chance of any false positive) at 5%, with no independence assumption.`,
          String.raw`Holm: compare the $i$th smallest p-value to $\alpha/(m-i+1)$, which is $0.005, 0.00556, 0.00625,\dots$. The third p-value $.008$ exceeds $0.00625$, so you stop after 2 discoveries. Holm always rejects at least as many as Bonferroni and has the same guarantee, so it dominates it.`,
          String.raw`Benjamini-Hochberg: find the largest $k$ with $p_{(k)}\le k\,q/m=0.005k$. Check $k=7$: $p_{(7)}=0.031\le0.035$. Check $k=8$: $0.042>0.040$. So $k=7$ and BH rejects the 7 smallest p-values.`,
          String.raw`BH controls the false discovery rate, the expected share of false discoveries among the rejections, at 5%. With 7 rejections the expected number of false ones is at most about $0.05\times7=0.35$, while FWER methods protect against even one.`,
          "Choice: use FWER control (Holm) when each false positive is costly, such as a confirmatory claim for a regulator. Use FDR control (BH) for screening, when you will follow up on the candidates and accept a small share of false leads."
        ],
        result: "Bonferroni and Holm find 2 discoveries each, while Benjamini-Hochberg at 5% finds 7. The difference is the target: FWER limits the chance of any false positive, FDR limits the proportion of false discoveries among those you report."
      },
      {
        tag: "Real world · quant research",
        title: "Backtest overfitting: the best of 1,000 random strategies",
        problem: "A researcher tests 1,000 strategies that are pure noise (true Sharpe ratio 0) on 5 years of data, and keeps the best. Estimate the Sharpe ratio of the winner, how many strategies pass a naive $|t|>1.96$ filter, and what Sharpe ratio is needed after a Bonferroni correction.",
        steps: [
          String.raw`With 5 years of data the sampling standard deviation of an estimated annualized Sharpe ratio is about $1/\sqrt5=0.447$. A null strategy's estimate is therefore roughly $N(0,0.447^2)$.`,
          "The expected maximum of $N$ independent standard normals grows slowly: $1.54$ for $N=10$, $2.51$ for $N=100$, $3.24$ for $N=1000$ and $3.85$ for $N=10{,}000$. The standard deviation of the maximum at $N=1000$ is about $0.35$.",
          String.raw`So the best of 1,000 null strategies has an expected Sharpe of about $3.24\times0.447=1.45$, and a simulation gives $1.448$. A "winner" with Sharpe 1.45 and a t-statistic of 3.2 appears from nothing but luck.`,
          String.raw`Naive filter: each null strategy passes $|t|>1.96$ with probability 5%, so about $1000\times0.05=50$ strategies pass, and the chance that at least one passes is essentially 1.`,
          String.raw`Bonferroni: the per-test level is $0.05/1000=5\times10^{-5}$, so the critical value is $z=4.056$ and the required Sharpe is $4.056/\sqrt5=1.81$ over 5 years.`,
          "So a backtest Sharpe of 1.5 from a search over 1,000 variants is perfectly consistent with zero skill. Count every variant you tried (including parameter tweaks), use an out-of-sample hold-out, and deflate the Sharpe ratio for the number of trials."
        ],
        result: "Even with zero skill, the best of 1,000 strategies shows a 5-year Sharpe of about 1.45, and around 50 strategies look individually significant. After a Bonferroni correction the bar rises to about 1.8, which is why selection from many trials must be counted in the statistics."
      }
    ],
    takeaway: "False discovery rate instead concerns the expected fraction of false positives among discoveries. Choose the family and the error target before inspecting results.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "False discovery proportion in a screening study",
        question: String.raw`A screen tests 200 hypotheses, of which only 20 are truly non-null. The test uses $\alpha=0.05$ and has power 0.80. Compute the expected true and false positives and the false discovery proportion. What does this say about the claim '95% of my findings are real'?`,
        hint: String.raw`Null hypotheses number $200-20=180$ and each is rejected with probability $\alpha$. Real effects are rejected with probability equal to the power.`,
        answer: [
          String.raw`False positives: $180\times0.05=9$. True positives: $20\times0.80=16$. Total rejections: $25$.`,
          "False discovery proportion: $9/25=0.36$. More than a third of the discoveries are false even though each test is run at 5%.",
          String.raw`The type I error rate $\alpha$ is a property conditional on the null being true. The share of false findings depends also on the base rate (here 10% real) and the power. With a base rate of 50% it would be $\frac{0.05\times100}{0.05\times100+0.8\times100}=5.9\%$.`,
          String.raw`If the power were only 0.2, the true positives drop to 4 and the false discovery proportion becomes $9/13=69\%$. Low power and rare real effects together create a field in which most findings are false.`,
          "Remedies: apply a BH correction when screening many candidates, raise power, and use a replication step, since a second independent test drives the false discovery proportion down sharply."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "Derive Bonferroni and Sidak for 20 tests",
        question: "You run $m=20$ independent tests and want the family-wise error rate to be 5%. Derive the Sidak per-test level, compare with Bonferroni's $0.05/20$, and compute the exact family-wise error rate that Bonferroni delivers under independence. Why is Bonferroni still valid under dependence?",
        hint: String.raw`For independent nulls, $P(\text{no false positive})=(1-\alpha_1)^m$. For dependence, use the union bound.`,
        answer: [
          String.raw`Sidak: set $1-(1-\alpha_1)^{20}=0.05$, so $\alpha_1=1-0.95^{1/20}=0.002561$.`,
          String.raw`Bonferroni uses $\alpha_1=0.05/20=0.0025$, slightly smaller, so it is a bit conservative. Its exact family-wise error under independence is $1-(1-0.0025)^{20}=0.0488$, just under 5%.`,
          String.raw`The union bound gives $P(\bigcup_iA_i)\le\sum_iP(A_i)=20\times0.0025=0.05$, with no independence needed. That is why Bonferroni is valid under any dependence, while Sidak needs independence (or positive dependence).`,
          "The gap between the two is negligible, 2.5% in the threshold. The main practical cost of either method is power: the corrected threshold is 20 times stricter than 0.05, so the critical z rises from 1.96 to 3.02.",
          "Use Holm instead, which has the same guarantee as Bonferroni but is uniformly more powerful, and consider hierarchical testing (a primary metric first) so you do not spend the whole error budget on secondary metrics."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "The Benjamini-Hochberg step-up trap",
        question: "Ten sorted p-values are .001, .010, .016, .018, .040, .30, .5, .7, .8, .9 and $q=0.05$. Run BH, then Holm, and explain why BH rejects the 3rd hypothesis even though $p_{(3)}$ is above its own threshold.",
        hint: String.raw`BH finds the largest $k$ with $p_{(k)}\le0.005k$ and rejects all hypotheses up to $k$, whatever happens in between.`,
        answer: [
          String.raw`BH thresholds are $0.005k$: $0.005,0.010,0.015,0.020,0.025,\dots$. Check: $p_{(1)}=.001\le.005$, $p_{(2)}=.010\le.010$, $p_{(3)}=.016>.015$, $p_{(4)}=.018\le.020$, $p_{(5)}=.040>.025$, and all later p-values exceed their thresholds.`,
          "The largest $k$ that passes is 4, so BH rejects the four smallest, including $p_{(3)}=.016$, which fails its own comparison. The procedure is step-up: one later pass rescues everything before it.",
          String.raw`Holm uses the thresholds $0.005,\,0.00556,\,0.00625,\dots$: $p_{(1)}=.001$ passes, $p_{(2)}=.010>0.00556$ fails and the procedure stops, so Holm rejects only 1.`,
          "Why the step-up is sound: the FDR guarantee is about the whole rejection set. Four small p-values out of 10 are far more than the 0.5 expected under the global null, which is evidence that most of them are real.",
          String.raw`Remember the assumptions: BH is proven for independent or positively dependent tests. For arbitrary dependence, use BY, which divides the level by $\sum_{i=1}^m1/i$ (2.93 for $m=10$).`
        ]
      },
      {
        tag: "Real world · genomics and metrics",
        title: "What an FDR of 5% means for a long list of metrics",
        question: "An experiment dashboard has 1,000 metrics. If all were truly unaffected, how many would be flagged at an unadjusted 5%? A Benjamini-Hochberg procedure at $q=0.05$ flags 80 metrics. How many of those are expected to be false?",
        hint: String.raw`The unadjusted count is $m\alpha$ for true nulls. BH guarantees FDR $\le q\times(m_0/m)\le q$.`,
        answer: [
          String.raw`If every metric were a true null, an unadjusted 5% level would flag $1000\times0.05=50$ of them by pure chance. A dashboard with that many metrics always shows red flags.`,
          String.raw`BH at $q=0.05$ keeps the expected false discovery proportion at or below 5%. With 80 rejections, the expected number of false ones is at most $0.05\times80=4$, and so at least about 76 are real effects on average.`,
          "It is an average over repeated experiments, not a guarantee for a single run. In any one run the false share can be higher or lower.",
          "Compare with Bonferroni, which would use the threshold $0.05/1000=0.00005$ and would flag far fewer metrics, as only effects with $|z|>4.06$ would survive. Bonferroni protects against any single false flag, BH accepts a few in exchange for power.",
          "In practice, declare a small number of primary and guardrail metrics before the test, apply the strict correction only to them, and treat everything else as exploratory with a BH-adjusted list for follow-up."
        ]
      }
    ]
  },
  "c:a-b-testing-in-practice": {
    intro: "An A/B test randomly assigns units such as users to a control or treatment so differences in outcomes can be attributed to assignment under the design assumptions. Choose a primary metric, the smallest useful effect, a sample-size plan and the stopping rule before seeing results. Report both the effect size and uncertainty.",
    formula: String.raw`\widehat\Delta=\hat p_B-\hat p_A,\qquad \widehat{\operatorname{SE}}(\widehat\Delta)=\sqrt{\frac{\hat p_A(1-\hat p_A)}{n_A}+\frac{\hat p_B(1-\hat p_B)}{n_B}}\quad\text{for independent units}`,
    visual: {kind:"flow",steps:["Prespecify metric and stopping rule","Randomize users","Collect outcomes and check assignment counts","Estimate lift and uncertainty"],caption:"Decisions made before assignment protect the interpretation of the final interval and test."},
    examples: [
      {
        tag: "Interview · experimentation",
        title: "Detecting a sample ratio mismatch before trusting any result",
        problem: "An A/B test is designed as a 50/50 split of 100,000 users but the dashboard shows 50,421 in treatment and 49,579 in control. The imbalance is only 0.84%. Test it, say what it implies for the results, and list the usual causes.",
        steps: [
          String.raw`Under correct randomization the treatment count is $\mathrm{Binomial}(100{,}000,\tfrac12)$, with mean $50{,}000$ and standard deviation $\sqrt{100000\times0.25}=158.1$.`,
          String.raw`The observed deviation is $421$ users, so $z=421/158.1=2.66$. Equivalent chi-square: $\chi^2=\sum\dfrac{(O-E)^2}{E}=2\times\dfrac{421^2}{50000}=7.09$ with 1 degree of freedom, giving $p=0.0078$.`,
          "A deviation this large would happen in fewer than 1 in 100 correct randomizations. Many platforms alarm at a stricter level such as $p<0.001$ because they run thousands of tests, but 0.0078 is still a signal to investigate, not to ignore.",
          "Why a 0.84% imbalance is serious: it means the users missing from one arm were removed in a way related to the arm. If the new variant crashes some sessions, or a redirect loses some users, those users vanish from treatment, and the remaining users are no longer comparable with control.",
          "Typical causes: bot filtering or logging that depends on the variant, redirects, a crash or slow page that stops the exposure event from firing, re-randomization of returning users, and bucketing bugs in a specific browser or country. Slice the imbalance by platform, country and entry point to find it.",
          "Until the cause is found and fixed, the treatment effect estimate is not trustworthy, whatever its p-value is. Rerun after the fix."
        ],
        result: String.raw`The sample ratio mismatch test gives $\chi^2=7.09$ and $p=0.0078$, so the split is not a plain 50/50 randomization. Do not read any metric until the cause is found, since selection into the arms may be driving the results.`
      },
      {
        tag: "Real world · guardrail metrics",
        title: "Guardrail latency: significant harm versus non-inferiority",
        problem: "A new ranking raises engagement but page latency rises by $+8$ ms with standard error 3 ms. The team's rule is that latency may not worsen by more than a margin of 10 ms. Test the difference from zero, build the 95% interval, and test non-inferiority against the margin.",
        steps: [
          "Difference from zero: $z=8/3=2.67$ and two-sided $p=0.0077$. The slowdown is statistically real, not noise.",
          String.raw`The 95% interval is $8\pm1.96\times3=[2.12,\,13.88]$ ms. The interval excludes 0, which agrees with the test, but it also extends above the 10 ms margin.`,
          String.raw`Non-inferiority asks a different question: $H_0:\Delta\ge10$ against $H_1:\Delta<10$. The statistic is $z=(8-10)/3=-0.667$, and the one-sided $p=P(Z<-0.667)=0.25$, so we cannot reject $H_0$.`,
          String.raw`Equivalently, non-inferiority requires the upper end of a one-sided 95% interval, $8+1.645\times3=12.94$ ms, to be below 10 ms, and it is not. Both readings say the same thing.`,
          "So the data show a real slowdown, and they cannot rule out a slowdown above the allowed budget. Noting the point estimate is below the margin is not sufficient: the question is about the upper confidence bound.",
          "Options: collect more data to narrow the standard error (halving the standard error needs four times the users), fix the latency regression, or negotiate the engagement gain against the latency cost explicitly."
        ],
        result: String.raw`Latency is $+8$ ms with 95% interval $[2.1,\,13.9]$ ms, significantly above zero and not shown to be within the 10 ms guardrail (non-inferiority $p=0.25$). Treat a guardrail as a hypothesis about the upper bound of harm, not as 'the p-value is small'.`
      }
    ],
    takeaway: "An unplanned stop after seeing significance can inflate false positives. Analyze at the randomization unit or account for its clustering, and watch for interference between users.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "CUPED: derive the optimal adjustment and the variance reduction",
        question: String.raw`CUPED replaces the outcome $Y$ with $Y-\theta(X-\bar X)$ where $X$ is a pre-experiment covariate. Derive the best $\theta$, show the adjustment is unbiased, and compute the variance reduction when $\mathrm{corr}(X,Y)=0.7$.`,
        hint: String.raw`Minimize $\mathrm{Var}(Y-\theta X)=\sigma_Y^2-2\theta\,\mathrm{Cov}(X,Y)+\theta^2\sigma_X^2$ over $\theta$.`,
        answer: [
          String.raw`Differentiate with respect to $\theta$: $-2\,\mathrm{Cov}(X,Y)+2\theta\sigma_X^2=0$, so $\theta^*=\mathrm{Cov}(X,Y)/\sigma_X^2$, the regression slope of $Y$ on $X$.`,
          String.raw`Substitute back: the minimum variance is $\sigma_Y^2-\dfrac{\mathrm{Cov}(X,Y)^2}{\sigma_X^2}=\sigma_Y^2(1-\rho^2)$.`,
          String.raw`Unbiasedness: $X$ is measured before assignment, so its mean is the same in both arms in expectation, and $E[\theta(X-\bar X)]$ is zero in each arm. The treatment effect estimate is therefore unchanged in expectation.`,
          String.raw`For $\rho=0.7$: variance factor $1-0.49=0.51$. A simulation gave $\hat\theta=0.7015$ and a variance ratio of $0.5086$, matching. The standard error falls by $1-\sqrt{0.51}=29\%$, equal to roughly twice the sample size.`,
          String.raw`Practical notes: use the same $\theta$ (pooled) in both arms, pick a pre-period covariate that does not depend on treatment, and expect smaller gains for new users who have no history.`
        ]
      },
      {
        tag: "Interview · experimentation",
        title: "Delta method for a ratio metric such as click-through rate",
        question: String.raw`In a test with $n=10{,}000$ users, mean impressions per user is $\mu_x=20$ (sd 8), mean clicks is $\mu_y=1.0$ (sd 1.6) and their covariance is 4.0. The metric is $R=\sum y/\sum x=0.05$. Compute the standard error with the delta method, and compare with the naive binomial formula.`,
        hint: String.raw`$\mathrm{Var}(\hat R)\approx\dfrac{\sigma_y^2+R^2\sigma_x^2-2R\sigma_{xy}}{n\mu_x^2}$. The naive formula treats each impression as an independent trial: $R(1-R)/(n\mu_x)$.`,
        answer: [
          String.raw`The numerator is $\sigma_y^2+R^2\sigma_x^2-2R\sigma_{xy}=2.56+0.0025\times64-2\times0.05\times4=2.56+0.16-0.40=2.32$.`,
          String.raw`The denominator is $n\mu_x^2=10000\times400=4\times10^6$. So $\mathrm{Var}(\hat R)=5.8\times10^{-7}$ and $\mathrm{SE}=0.000762$.`,
          String.raw`Naive: $\sqrt{0.05\times0.95/(10000\times20)}=\sqrt{2.375\times10^{-7}}=0.000487$. It is 36% too small, because impressions from the same user are correlated, so there are fewer independent observations than 200,000.`,
          String.raw`Why: the randomization unit is the user, so the analysis unit must be the user. The delta method linearizes the ratio around $(\mu_x,\mu_y)$, so that the variance comes from the per-user pairs $(x_i,y_i)$.`,
          "Using the naive standard error would inflate the statistic by a factor of 1.56, so a true-null test would be declared significant about 21% of the time instead of 5%. For ratio metrics, use the delta method, a user-level bootstrap, or analyze per-user metrics directly."
        ]
      },
      {
        tag: "Real world · experimentation",
        title: "Simpson's paradox in an A/B test readout",
        question: "Control: 1,000 desktop users converting at 10% and 200 mobile users at 2%. Treatment: 200 desktop users at 12% and 1,000 mobile users at 2.4%. Compute the pooled conversion in each arm, explain the paradox, and say what it reveals about the experiment.",
        hint: "Pooled rate is the weighted average of the segment rates, with weights equal to each segment's share of that arm's users.",
        answer: [
          String.raw`Control: $100+4=104$ conversions out of 1,200, so $8.67\%$. Treatment: $24+24=48$ out of 1,200, so $4.0\%$.`,
          "Within each segment treatment is better (desktop 12% against 10%, mobile 2.4% against 2%), yet the pooled rate is lower in treatment. That is Simpson's paradox: the arms have very different segment mixes, with 83% desktop in control and 17% desktop in treatment.",
          "The pooled number mostly reflects the mix, not the product. Desktop converts at about 5 times the mobile rate, so shifting traffic to mobile drags the average down.",
          "In a properly randomized test both arms should have the same segment mix, up to noise. A mix this different is a red flag, like a sample ratio mismatch inside segments: a bucketing bug, a platform-specific exposure problem or a bad rollout.",
          String.raw`Standardizing to a common 50/50 mix gives control $0.5\times10+0.5\times2=6.0\%$ and treatment $0.5\times12+0.5\times2.4=7.2\%$, a lift of $+1.2$ points. But the right fix is to repair the assignment, not to adjust the numbers after the fact.`
        ]
      }
    ]
  },
  "c:correlation-regression-and-causation": {
    intro: "Correlation describes linear association. Simple linear regression with an intercept predicts an outcome from a predictor by fitting a line. Neither establishes what would happen if you intervened on the predictor: a confounder, a factor influencing both variables, can create an association even with no causal effect.",
    formula: String.raw`\beta_1=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}=\rho_{X,Y}\frac{\sigma_Y}{\sigma_X},\qquad \beta_0=\mathbb E[Y]-\beta_1\mathbb E[X]`,
    examples: [
      {
        tag: "Interview · statistics",
        title: "Two regressions from one correlation: regression to the mean",
        problem: String.raw`Scores on two tests have standard deviations 10 and 15 and correlation 0.6. Find the slope of the regression of test 2 on test 1 and the reverse slope, show their product is $\rho^2$, and say what the expected test 2 score is for a student 2 standard deviations above the mean on test 1.`,
        steps: [
          String.raw`The regression slope of $Y$ on $X$ is $\beta_{yx}=\rho\,\sigma_y/\sigma_x=0.6\times15/10=0.9$ points of test 2 per point of test 1.`,
          String.raw`The reverse slope is $\beta_{xy}=\rho\,\sigma_x/\sigma_y=0.6\times10/15=0.4$. These differ because each regression minimizes errors in a different direction: only the correlation is symmetric.`,
          String.raw`Their product is $0.9\times0.4=0.36=\rho^2$, which is the fraction of variance explained ($R^2$) in either direction. So $R^2=0.36$: 36% of the variance of test 2 is accounted for by test 1.`,
          String.raw`Standardize: a student at $+2$ standard deviations on test 1 is expected at $\rho\times2=+1.2$ standard deviations on test 2. In points, that is $1.2\times15=18$ above the test 2 mean, while 2 standard deviations of test 1 is 20 points above its mean.`,
          "So the expected score is pulled toward the mean by a factor of 0.6. This is regression to the mean: it happens whenever two measures are imperfectly correlated and needs no causal story (no 'slump' or 'complacency').",
          String.raw`The residual standard deviation is $\sigma_y\sqrt{1-\rho^2}=15\times0.8=12$, so even with a +2 SD first score the second score is quite uncertain.`
        ],
        result: String.raw`The slopes are 0.9 and 0.4 with product $\rho^2=0.36$. A student at +2 SD on one test is expected at only +1.2 SD on the other, because extreme scores contain luck that does not repeat.`
      },
      {
        tag: "Real world · observational analysis",
        title: "Omitted-variable bias: a confounder inflates a feature's effect sixfold",
        problem: String.raw`Users with high underlying enthusiasm $Z$ use a feature $X$ more and also spend more. The data are $X=0.8Z+0.6\varepsilon$ (so $\mathrm{Var}(X)=1$) and $Y=0.1X+0.7Z+\text{noise}$, so the true effect of $X$ on $Y$ is 0.1. Compute the naive regression slope and the slope after controlling for $Z$.`,
        steps: [
          String.raw`The true causal effect of the feature is $0.1$ per unit of $X$. A product analyst who regresses $Y$ on $X$ without knowing $Z$ gets the slope $\mathrm{Cov}(X,Y)/\mathrm{Var}(X)$.`,
          String.raw`Compute: $\mathrm{Cov}(X,Y)=0.1\,\mathrm{Var}(X)+0.7\,\mathrm{Cov}(X,Z)=0.1+0.7\times0.8=0.66$, and $\mathrm{Var}(X)=0.64+0.36=1$. So the naive slope is $0.66$, which is 6.6 times the true effect.`,
          String.raw`General formula for omitted-variable bias: $\text{bias}=\gamma\times\delta$ where $\gamma=0.7$ is the effect of $Z$ on $Y$ and $\delta=\mathrm{Cov}(X,Z)/\mathrm{Var}(X)=0.8$ is the slope of $Z$ on $X$. Here $0.7\times0.8=0.56$, giving $0.1+0.56=0.66$.`,
          "Adjusting for $Z$ by multiple regression gives $0.0992$ for $X$ and $0.700$ for $Z$ in a simulation, both near the truth. The correlation between $X$ and $Y$ is $0.52$, impressively large yet almost entirely due to $Z$.",
          "The adjustment only works if $Z$ is measured. Unmeasured confounders cannot be controlled, and adjusting for variables caused by $X$ (mediators or colliders) can create new bias.",
          "Randomization breaks the link between $X$ and $Z$ by design, which is why an experiment, an instrument or a credible natural experiment is needed for a causal claim about the feature."
        ],
        result: "The naive slope is 0.66 against a true effect of 0.1, because enthusiasm drives both usage and spending. After controlling for the confounder the slope is 0.099. A strong correlation does not give a causal effect without randomization or credible adjustment."
      }
    ],
    takeaway: "Prediction asks what outcomes tend to accompany X; causation asks what outcomes change if you set X. Randomization can justify a causal comparison under design assumptions.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Zero correlation with perfect dependence",
        question: String.raw`Let $X$ be uniform on $\{-2,-1,0,1,2\}$ and $Y=X^2$. Compute the correlation exactly and explain what that says about using correlation to detect relationships. Name two better tools.`,
        hint: "Compute $E[X]$, $E[Y]$ and $E[XY]=E[X^3]$ using the five equally likely values.",
        answer: [
          "$E[X]=(-2-1+0+1+2)/5=0$ and $E[Y]=E[X^2]=(4+1+0+1+4)/5=2$.",
          String.raw`$E[XY]=E[X^3]=(-8-1+0+1+8)/5=0$. So $\mathrm{Cov}(X,Y)=0-0\times2=0$ and the correlation is exactly $0$, even though $Y$ is a deterministic function of $X$.`,
          String.raw`Correlation measures linear association only. Any symmetric distribution of $X$ gives $\mathrm{Corr}(X,X^2)=0$, because all odd moments vanish by symmetry.`,
          "So independence implies zero correlation, but not the reverse. Zero correlation is only equivalent to independence for jointly Gaussian variables.",
          "Better tools: plot the data first, use mutual information or the distance correlation (which is 0 only under independence), or fit a flexible model such as splines or gradient boosting and measure the held-out improvement over a linear one."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "Collider bias: selection creates a negative correlation",
        question: "Talent $A$ and luck $B$ are independent standard normals. A program admits only those with $A+B>1$, which is 24% of people. Within the admitted group, what is the correlation of $A$ and $B$? What if the threshold is $A+B>0$? Explain how this misleads analyses.",
        hint: String.raw`$A+B\sim N(0,2)$, so $P(A+B>1)=P(Z>0.707)=0.24$. The correlation among the selected is found by simulation or by truncated-normal moments.`,
        answer: [
          "Admission is a function of both variables, so it is a collider. Selection on a sum, $A+B>c$, means that a low $A$ must be offset by a high $B$, creating a negative dependence.",
          "For the threshold $A+B>1$, 24% are admitted and the correlation of $A$ and $B$ among the admitted is about $-0.62$. For $A+B>0$ (half selected) it is about $-0.47$.",
          "The stricter the selection, the stronger the induced negative correlation. The unselected population has exactly zero correlation.",
          "Real examples: among hired candidates, degree prestige and interview performance look negatively related. Among published papers, novelty and rigor look negatively related. Among hospital patients, two unrelated diseases look associated (Berkson's bias).",
          "Defence: do not condition on a variable that is caused by both factors you study. Be explicit about the selection that produced your sample, and when a surprising negative correlation appears inside a filtered population, suspect selection before a causal story."
        ]
      },
      {
        tag: "Real world · measurement",
        title: "Regression dilution: noisy features shrink slopes",
        question: String.raw`The true relation is $Y=2X$ with $\mathrm{Var}(X)=1$. You observe $X^*=X+U$ with independent noise $U$ of standard deviation 1, and then of 0.5. Derive the expected fitted slope in each case, and say what this does to feature-importance conclusions.`,
        hint: String.raw`The attenuation factor is the reliability $\lambda=\sigma_X^2/(\sigma_X^2+\sigma_U^2)$, and the fitted slope is $\lambda\times$ the true slope.`,
        answer: [
          String.raw`Regress $Y$ on $X^*$: slope $=\mathrm{Cov}(Y,X^*)/\mathrm{Var}(X^*)=2\sigma_X^2/(\sigma_X^2+\sigma_U^2)=2\lambda$.`,
          String.raw`With $\sigma_U=1$: $\lambda=1/(1+1)=0.5$, so the slope falls from 2 to $1.0$. With $\sigma_U=0.5$: $\lambda=1/(1+0.25)=0.8$, so the slope is $1.6$.`,
          "The bias is always toward zero (attenuation) in simple regression, and it does not vanish as the sample size grows. It is a bias of the model, not of finite samples.",
          "Consequence: a noisily measured but truly important feature looks weak, and a cleanly measured weaker feature can look more important than it is. For example, self-reported income against measured age. Comparing coefficients across features with different noise levels is therefore misleading.",
          String.raw`Fixes: measure reliability with repeated measurements and correct the slope by dividing by $\lambda$, use errors-in-variables or instrumental-variable estimators, or improve the measurement. Noise in $Y$ (the outcome) does not bias the slope; it only widens the interval.`
        ]
      },
      {
        tag: "Real world · causal inference",
        title: "Intent-to-treat versus the effect on compliers",
        question: "In an ad experiment only 40% of users assigned to see the ad actually see it (the rest never scroll to it), and nobody in control sees it. Conversion in the assigned group is 2 percentage points higher than control. Compute the intent-to-treat effect and the effect on users who actually see the ad, and state the assumptions.",
        hint: "The instrumental-variable (Wald) estimator divides the effect of assignment on the outcome by the effect of assignment on exposure.",
        answer: [
          "The intent-to-treat (ITT) effect is the assignment effect on conversion: 2 points. It is a valid causal effect of offering the ad, and is what the business gets in practice.",
          String.raw`The first stage is the effect of assignment on exposure: $0.40-0=0.40$. The effect on compliers (the local average treatment effect) is $\text{LATE}=\dfrac{\text{ITT}}{\text{compliance}}=\dfrac{2}{0.40}=5$ percentage points.`,
          "A naive comparison of the 40% of treated users who saw the ad against everybody in control would be biased, since users who scroll to the ad are more engaged to begin with. The ratio uses only the randomized assignment, so it is not affected.",
          "Assumptions: (1) relevance, assignment changes exposure; (2) exclusion, assignment affects conversion only through seeing the ad; (3) monotonicity, nobody avoids the ad because of the assignment. The estimate applies to compliers, not to everyone.",
          "The diluted ITT of 2 points is the right number for forecasting launch revenue at 40% reach. The 5 point LATE is the right number for judging the creative among people who see it, and the right number to project to a higher reach if exposure could be raised."
        ]
      }
    ]
  },
  "c:prior-likelihood-and-posterior": {
    intro: "Bayesian inference treats an unknown parameter as uncertain and represents that uncertainty by a distribution. The prior represents knowledge before these data, the likelihood compares how well parameters explain the data, and the posterior is the normalized result of multiplying them. The normalizer is called the evidence.",
    formula: String.raw`p(\theta\mid D)=\frac{p(D\mid\theta)p(\theta)}{\int p(D\mid u)p(u)\,du}\quad\text{for a continuous parameter; sum for discrete candidates}`,
    visual: {kind:"flow",steps:["Start with prior weights","Multiply by data likelihoods","Divide by total weight","Read posterior probabilities"],caption:"Likelihood tilts prior weights toward parameters that better explain the observation; normalization makes them probabilities again."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Update the odds that a counterparty is informed after a run of buys",
        problem: "A market maker believes that 5% of the counterparties who send her a given type of order are informed. An informed counterparty buys with probability 0.7 on each order, an uninformed one with probability 0.5, and orders are independent given the type. A counterparty sends five orders in a row, all buys. What is the probability it is informed, and what happens if the fifth order is a sell instead?",
        steps: [
          String.raw`Work in odds form. Bayes' rule says posterior odds equal prior odds times the likelihood ratio, because the evidence term $p(D)$ cancels when two hypotheses are compared. The prior odds are $0.05/0.95\approx0.0526$.`,
          "One buy has likelihood ratio $0.7/0.5=1.4$. A sell has likelihood ratio $0.3/0.5=0.6$. Given the type, orders are independent, so likelihoods multiply and the ratios multiply too.",
          String.raw`Five buys give $$\text{posterior odds}=0.0526\times1.4^{5}=0.0526\times5.378\approx0.2831,$$ so $P(\text{informed})=0.2831/1.2831\approx0.2206$.`,
          String.raw`Check the sequential path. After each buy the probability is $0.0686,\ 0.0935,\ 0.1262,\ 0.1682,\ 0.2206$. Feeding in one order at a time gives the same answer as one batch update, which is a good consistency check on the independence assumption.`,
          String.raw`If the sequence is four buys and one sell, the odds are $0.0526\times1.4^{4}\times0.6\approx0.1213$, so the probability is $0.1213/1.1213\approx0.1082$. Order does not matter, only the counts.`
        ],
        result: "After five buys the counterparty is informed with probability about 22%, up from 5%, and after four buys plus a sell it is about 11%. Five buys in a row is not decisive evidence because each buy is only 1.4 times likelier under the informed hypothesis. A sensible response is to widen the quote modestly and keep updating, not to treat the counterparty as toxic."
      },
      {
        tag: "Real world · fraud detection",
        title: "Read a fraud rule's precision off Bayes' rule and stack a second signal",
        problem: "A payments company has a fraud rate of 0.2%. A rule flags 90% of fraudulent transactions and 3% of legitimate ones. Of 1,000,000 transactions, how many are flagged and what fraction of the flagged ones are fraud? A second, conditionally independent rule flags 60% of fraud and 5% of legitimate transactions. What is the fraud probability when both flag?",
        steps: [
          String.raw`Write the joint weights for the flag event. Fraud and flagged: $0.002\times0.9=0.0018$. Legitimate and flagged: $0.998\times0.03=0.02994$. Their sum is the evidence $P(\text{flag})=0.03174$.`,
          String.raw`Normalize: $$P(\text{fraud}\mid\text{flag})=\frac{0.0018}{0.03174}\approx0.0567.$$ In counts, about 31,740 transactions are flagged, of which about 1,800 are fraud.`,
          String.raw`The base rate dominates. The rule catches 90% of fraud, but legitimate traffic is 499 times larger than fraud, so even a 3% false-positive rate produces roughly 16.6 false alarms per true detection ($0.02994/0.0018\approx16.6$).`,
          String.raw`For the second rule the likelihood ratio is $0.6/0.05=12$. Start from the posterior odds after rule one, $0.0567/0.9433\approx0.0601$, and multiply: $0.0601\times12\approx0.7214$. Convert back: $0.7214/1.7214\approx0.419$.`,
          "The multiplication is valid only if the rules are conditionally independent given the class. Two rules that read the same features are positively correlated, and then 12 overstates the real evidence, so the true posterior would be lower than 0.419."
        ],
        result: "One flag means fraud with probability only about 5.7% (precision), and two independent flags raise it to about 42%. The operational lesson is that rule quality must be judged by precision at the real base rate, and that independent signals are worth stacking while correlated ones are not."
      }
    ],
    takeaway: "A posterior is conditional on the chosen model, prior and data. A Bayesian credible interval contains a stated amount of posterior probability under those choices.",
    practice: [
      {
        tag: "Real world · LLM evaluation",
        title: "How worried should you be when a contamination detector fires?",
        question: "Assume 10% of the benchmark items in your evaluation suite leaked into pretraining data. An overlap detector flags 80% of leaked items and 10% of clean items. An item is flagged. What is the probability it leaked? A second, independent check flags 50% of leaked and 5% of clean items and also fires. What now?",
        hint: "Compute the weighted likelihoods of both hypotheses, then normalize. For the second check use odds and likelihood ratios.",
        answer: [
          String.raw`Weighted likelihoods: leaked and flagged $0.10\times0.8=0.08$, clean and flagged $0.90\times0.1=0.09$. The evidence is $0.17$, so $P(\text{leaked}\mid\text{flag})=0.08/0.17\approx0.471$.`,
          "A flag is slightly less than a coin flip of leakage, even though the detector has 80% recall. The prior of 10% and the 10% false-positive rate carry about the same weight as the recall.",
          String.raw`In odds form the posterior odds are $(0.1/0.9)\times(0.8/0.1)=0.889$. The second check has ratio $0.5/0.05=10$, so the odds become $8.89$ and the probability is $8.89/9.89\approx0.899$.`,
          "The trap is independence. Two checks that both measure text overlap fire together on the same items, so the true joint likelihood ratio is below 80 and the 0.899 is optimistic. Use detectors that rely on different mechanisms, such as n-gram overlap and a model-memorization probe."
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "The rare two-headed coin in a bag",
        question: "A bag holds 1,000 coins. One is two-headed and 999 are fair. You draw a coin at random and flip it 10 times, getting 10 heads. What is the probability it is the two-headed coin, and what is the probability the next flip is heads?",
        hint: "Compare the weighted likelihoods of the two hypotheses. For the next flip, average over both hypotheses with the posterior weights.",
        answer: [
          String.raw`Two-headed: prior $0.001$ times likelihood $1$. Fair: prior $0.999$ times likelihood $2^{-10}=1/1024\approx0.000977$, which gives $0.000976$.`,
          String.raw`The weights are almost identical, so $P(\text{two-headed}\mid 10\text{ heads})=0.001/(0.001+0.000976)\approx0.506$. Ten heads only just overcomes the 1000-to-1 prior.`,
          String.raw`The predictive probability of heads is $0.506\times1+0.494\times0.5\approx0.753$. It is not 0.5, because the evidence has shifted weight to the biased coin, and it is not 1, because the fair coin is still about as likely.`,
          "The posterior moves quickly with more heads: after 5, 10, 15 and 20 heads it is about 0.031, 0.506, 0.970 and 0.999. Each extra head doubles the odds. The common trap is to answer $1/1000$ (ignoring the data) or $1$ (ignoring the prior)."
        ]
      },
      {
        tag: "Interview · statistics",
        title: "Sixty heads in 100 flips: why a p-value and a Bayes factor disagree",
        question: String.raw`You see 60 heads in 100 flips. The exact two-sided binomial test of $p=0.5$ gives $p\text{-value}\approx0.057$. Now compare $M_0$: $p=0.5$ against $M_1$: $p\sim\text{Uniform}(0,1)$ with prior probability one half each. Compute the Bayes factor and the posterior probability of $M_0$, and explain the difference.`,
        hint: String.raw`The marginal likelihood under $M_1$ is $\int_0^1\binom{n}{k}p^k(1-p)^{n-k}dp$, a Beta integral that equals $1/(n+1)$ for every $k$.`,
        answer: [
          String.raw`Under $M_0$ the likelihood is $\binom{100}{60}2^{-100}\approx0.01084$.`,
          String.raw`Under $M_1$ the integral is $\binom{n}{k}B(k+1,n-k+1)=1/(n+1)=1/101\approx0.00990$, the same for every $k$ because a uniform prior makes every count equally likely.`,
          String.raw`The Bayes factor is $BF_{01}=0.01084/0.00990\approx1.095$, slightly in favor of the null. With equal prior probabilities, $P(M_0\mid D)=1.095/2.095\approx0.523$.`,
          "So a result near the conventional significance line corresponds to essentially no evidence against a fair coin. The alternative M1 spreads its prior over all values of p and wastes most of its probability on values that explain 60 heads poorly (an Occam penalty). This is the Lindley-Jeffreys disagreement between small p-values and Bayes factors.",
          "The caveat is that the Bayes factor depends on the prior under M1. A tighter prior around 0.6 would favor M1. The result is a reminder that Bayesian model comparison is sensitive to the prior in a way that posterior inference within a model is not, and it should be reported with a sensitivity analysis."
        ]
      }
    ]
  },
  "c:conjugate-priors": {
    intro: "A prior is conjugate to a likelihood when the posterior stays in the same family. For an unknown success probability p, a beta prior has factors that are powers of p and 1 − p. The Bernoulli likelihood has the same form, so updating just adds observed successes and failures to the shape parameters.",
    formula: String.raw`p\sim\operatorname{Beta}(\alpha,\beta),\qquad p\mid D\sim\operatorname{Beta}(\alpha+k,\beta+n-k)\quad\text{after }k\text{ successes in }n\text{ trials}`,
    visual: {kind:"plot",x:"Success probability p",y:"Density",series:[{label:"Beta(1,1) prior",points:[[0,1],[0.25,1],[0.5,1],[0.75,1],[1,1]]},{label:"Beta(3,2) after two successes and one failure",points:[[0,0],[0.25,0.5625],[0.5,1.5],[0.6666666666666666,1.7777777777777777],[0.75,1.6875],[1,0]]}],caption:"The posterior density peaks near two-thirds rather than treating all candidate probabilities equally."},
    examples: [
      {
        tag: "Interview · data science",
        title: "Derive the beta-binomial update and read the prior as pseudo-counts",
        problem: String.raw`A conversion rate $p$ has a $\text{Beta}(2,8)$ prior. You observe 30 conversions in 100 independent visits. Derive the posterior, express its mean as a weighted average of the prior mean and the sample fraction, and give a 95% credible interval. What does the prior contribute?`,
        steps: [
          String.raw`Multiply prior and likelihood and keep only the factors that depend on $p$. $$p(p\mid D)\propto p^{\alpha-1}(1-p)^{\beta-1}\cdot p^{k}(1-p)^{n-k}=p^{\alpha+k-1}(1-p)^{\beta+n-k-1}.$$`,
          String.raw`This is the kernel of $\text{Beta}(\alpha+k,\beta+n-k)$, and the normalizing constant is determined because a density integrates to one. Here the posterior is $\text{Beta}(2+30,\,8+70)=\text{Beta}(32,78)$.`,
          String.raw`The posterior mean is $32/110\approx0.2909$. Writing it as a weighted average gives $\frac{\alpha+\beta}{\alpha+\beta+n}\cdot\frac{\alpha}{\alpha+\beta}+\frac{n}{\alpha+\beta+n}\cdot\frac{k}{n}=0.0909\times0.2+0.9091\times0.3\approx0.2909$.`,
          String.raw`The weights show that the prior is worth $\alpha+\beta=10$ pseudo-observations against 100 real ones, which is why it moves the estimate from 0.30 to 0.291. The posterior sd is $\sqrt{\frac{32\cdot78}{110^2\cdot111}}\approx0.0431$.`,
          String.raw`The central 95% credible interval from the $\text{Beta}(32,78)$ quantiles is about $(0.210,\,0.379)$. It is slightly asymmetric around the mean 0.291 (0.081 below, 0.088 above), which a normal approximation would miss.`
        ],
        result: String.raw`The posterior is $\text{Beta}(32,78)$ with mean $\approx0.291$ and 95% interval $\approx(0.210,0.379)$. Conjugacy turns inference into bookkeeping: add successes and failures to the shape parameters. The prior behaves like 10 imagined visits, so its influence fades as $n$ grows.`
      },
      {
        tag: "Real world · ad ranking",
        title: "Shrink click-through rates so a lucky small ad does not outrank a proven one",
        problem: String.raw`An ad platform's historical click rate is about 2%, and the spread across ads corresponds to a $\text{Beta}(10,490)$ prior (mean 0.02, prior strength 500 impressions). Ad A has 1 click in 10 impressions (10%). Ad B has 30 clicks in 1,000 impressions (3%). Which one should the ranker show, and why does the raw rate mislead?`,
        steps: [
          String.raw`Update each ad with the same prior. Ad A: $\text{Beta}(10+1,\,490+9)=\text{Beta}(11,499)$. Ad B: $\text{Beta}(10+30,\,490+970)=\text{Beta}(40,1460)$.`,
          String.raw`The posterior means are $11/510\approx0.0216$ for A and $40/1500\approx0.0267$ for B. The shrinkage weight on A's data is $10/510\approx2\%$, so A's observed 10% barely moves the estimate away from the prior mean 2%.`,
          String.raw`Compare the uncertainty. The 90% intervals are about $(0.0122,\,0.0331)$ for A and $(0.0202,\,0.0338)$ for B. A's interval is about 50% wider (width 0.021 against 0.014), and it is not wider still only because the prior supplies 500 pseudo-impressions of information.`,
          "Rank by posterior mean for expected revenue, or by a lower quantile if the platform wants a conservative ranking. Both place B ahead here. Raw rates would put A ahead by a factor of 3.3 on a single click.",
          String.raw`The prior must be checked. If real ad rates varied from 0.1% to 20%, the prior would be too tight and would over-shrink good new ads. Empirical Bayes fits $(\alpha,\beta)$ from the portfolio of all ads.`
        ],
        result: "Show ad B: its posterior mean CTR is about 2.67% against 2.16% for A. Shrinkage with a beta prior is a principled way to rank items with very different exposure. New ads still get explored if the ranker adds a bonus based on posterior uncertainty, for example Thompson sampling."
      }
    ],
    takeaway: "Conjugacy makes the update simple, but convenience is not a reason to choose a prior that gives implausible predictions.",
    practice: [
      {
        tag: "Real world · trading infrastructure",
        title: "Gamma-Poisson update for an order arrival rate",
        question: String.raw`The number of orders per minute at a venue is modeled as $\text{Poisson}(\lambda)$ with prior $\lambda\sim\text{Gamma}(2,1)$ (shape 2, rate 1). You observe 3, 5 and 4 orders in three independent minutes. Derive the posterior and report its mean, standard deviation and a 95% credible interval.`,
        hint: String.raw`The likelihood is proportional to $\lambda^{\sum x_i}e^{-n\lambda}$, which has the same form as the Gamma density $\lambda^{\alpha-1}e^{-\beta\lambda}$.`,
        answer: [
          String.raw`The likelihood of the counts is $\prod\lambda^{x_i}e^{-\lambda}/x_i!\propto\lambda^{12}e^{-3\lambda}$, since $3+5+4=12$ and there are 3 minutes.`,
          String.raw`The prior is $\propto\lambda^{1}e^{-\lambda}$. The product is $\lambda^{13}e^{-4\lambda}$, which is $\text{Gamma}(14,4)$: shape $\alpha+\sum x_i=14$ and rate $\beta+n=4$.`,
          String.raw`The posterior mean is $14/4=3.5$ orders per minute, the variance is $\alpha/\beta^2=14/16=0.875$ and the sd is $\approx0.935$. The 95% central interval is about $(1.91,\,5.56)$.`,
          String.raw`The sample mean is 4.0 and the prior mean is 2, so the posterior mean 3.5 sits between them. The prior counts as one minute of data (its rate 1) against three real minutes, which gives $\tfrac14\times2+\tfrac34\times4=3.5$. The trap is the parameterization: software such as SciPy takes a scale, which is the inverse of the rate, so a rate of 4 is scale $1/4$.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Shrink a backtest Sharpe ratio toward a skeptical prior",
        question: String.raw`A researcher's backtest shows an annualized Sharpe ratio of 1.5 with standard error 0.6. Your prior for the true Sharpe of a new strategy is $\mathcal N(0,0.5^2)$. Assuming the estimate is $\mathcal N(\text{true},0.6^2)$, compute the posterior mean and sd, and explain how much weight the data gets.`,
        hint: "Precisions (inverse variances) add, and the posterior mean is the precision-weighted average of the prior mean and the estimate.",
        answer: [
          String.raw`The prior precision is $1/0.25=4$ and the data precision is $1/0.36\approx2.778$. The posterior precision is $6.778$, so the posterior variance is $0.1475$ and the sd is $\approx0.384$.`,
          String.raw`The posterior mean is $\dfrac{4\times0+2.778\times1.5}{6.778}\approx0.615$. The weight on the data is $2.778/6.778\approx0.41$.`,
          "The skeptical prior cuts the headline 1.5 to about 0.6 and shrinks the standard error from 0.6 to 0.38. A sensible quant desk treats most backtested Sharpe ratios this way because the prior for a new idea is centered near zero.",
          "The prior width carries the argument. If the prior sd were 2 instead of 0.5, the weight on the data would be about 0.92 and the posterior mean about 1.38. The interview point is that selection effects and multiple testing are best handled by choosing the prior from the population of ideas the researcher tried, not from the one idea that looked good."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "A mixture of conjugate priors stays conjugate: update the weights",
        question: String.raw`A prior for a conversion rate is an equal mixture of $\text{Beta}(1,9)$ (a "weak product" belief) and $\text{Beta}(9,1)$ (a "strong product" belief). After 7 successes in 10 trials, what is the posterior? Show that the mixture is closed under updating and compute the new weights and the posterior mean.`,
        hint: String.raw`Each component updates like an ordinary beta prior, and its weight is multiplied by its marginal likelihood $B(\alpha+k,\beta+n-k)/B(\alpha,\beta)$ and then renormalized.`,
        answer: [
          String.raw`Write the prior as $\sum_i w_i\,\text{Beta}(p;\alpha_i,\beta_i)$. The posterior is proportional to $\sum_i w_i\,\pi_i(p)\,L(p)$, and each term $\pi_i(p)L(p)$ is $\text{Beta}(\alpha_i+k,\beta_i+n-k)$ times the constant $B(\alpha_i+k,\beta_i+n-k)/B(\alpha_i,\beta_i)$.`,
          String.raw`So the posterior is again a mixture of betas, with updated components $\text{Beta}(8,12)$ and $\text{Beta}(16,4)$ and weights proportional to $w_iB(\alpha_i+k,\beta_i+n-k)/B(\alpha_i,\beta_i)$.`,
          String.raw`The ratio of the two weights is $\dfrac{B(8,12)/B(1,9)}{B(16,4)/B(9,1)}=\dfrac{7!\,11!}{15!\,3!}\approx0.0256=\dfrac1{39}$. The new weights are $1/40=0.025$ and $39/40=0.975$.`,
          String.raw`The posterior mean is $0.025\times\frac{8}{20}+0.975\times\frac{16}{20}=0.01+0.78=0.79$. The data (0.7) strongly favors the "strong product" component, so the weak-product belief all but disappears.`,
          "The takeaway is that mixtures of conjugate priors give flexible, multimodal priors with exact updating, and the component weights act like posterior model probabilities. The trap is to update only the components and forget to reweight them."
        ]
      }
    ]
  },
  "c:the-posterior-predictive-distribution": {
    intro: "A posterior predictive distribution forecasts new data by averaging their sampling distribution over the posterior for the model parameter. It carries both uncertainty about the parameter and variation in new outcomes. A plug-in forecast uses only one parameter value and can miss that extra uncertainty.",
    formula: String.raw`p(y_{\rm new}\mid D)=\int p(y_{\rm new}\mid\theta)p(\theta\mid D)\,d\theta\quad\text{when new data and old data are independent given }\theta`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Beta-binomial predictive: why plugging in the posterior mean understates the spread",
        problem: String.raw`A success probability has a $\text{Beta}(8,4)$ posterior (7 successes and 3 failures from a uniform prior). Compute the probability that the next three independent trials all succeed, and compare it with the plug-in value. Then find the mean and variance of the number of successes in the next 10 trials, and $P(\ge9)$.`,
        steps: [
          String.raw`Conditional on $p$ the three trials are independent, so $P(\text{three successes}\mid p)=p^3$. Average over the posterior: $E[p^3]=\dfrac{\alpha(\alpha+1)(\alpha+2)}{(\alpha+\beta)(\alpha+\beta+1)(\alpha+\beta+2)}=\dfrac{8\cdot9\cdot10}{12\cdot13\cdot14}=\dfrac{720}{2184}\approx0.3297$.`,
          String.raw`The plug-in value uses the posterior mean $2/3$ and gives $(2/3)^3\approx0.2963$. By Jensen's inequality $E[p^3]\ge(E[p])^3$, so the plug-in always understates the chance of a streak.`,
          String.raw`For 10 trials the count is beta-binomial. Its mean is $10\times8/12\approx6.667$ and its variance is $$n\frac{\alpha\beta}{(\alpha+\beta)^2}\cdot\frac{\alpha+\beta+n}{\alpha+\beta+1}=2.222\times\frac{22}{13}\approx3.761.$$`,
          String.raw`The plug-in binomial has the same mean but variance $10\times\tfrac23\times\tfrac13=2.222$. The extra factor $(\alpha+\beta+n)/(\alpha+\beta+1)\approx1.69$ is the price of not knowing $p$, and it grows with $n$.`,
          String.raw`The tail differs too: $P(\ge9)\approx0.185$ under the beta-binomial against $0.104$ for the plug-in binomial. Ignoring parameter uncertainty nearly halves the probability of a very good batch.`
        ],
        result: "The predictive probabilities are 0.330 for three successes and 0.185 for at least 9 of 10, compared with 0.296 and 0.104 from plugging in $p=2/3$. Predictive counts are overdispersed relative to a binomial because outcomes share the unknown $p$. Use the predictive distribution for any forecast, tail estimate or capacity plan."
      },
      {
        tag: "Real world · capacity planning",
        title: "Size a queue from a Gamma posterior on the arrival rate",
        problem: String.raw`A service logged 30 requests in 10 hours, so with a nearly flat prior its arrival rate has posterior $\lambda\sim\text{Gamma}(30,10)$ per hour (mean 3 per hour). Capacity planning needs the distribution of the count in the next 2 hours. Compare the predictive with a plug-in Poisson with rate $2\times3=6$, and find the 99th percentile and the chance of exceeding 12.`,
        steps: [
          String.raw`Conditional on $\lambda$, the 2-hour count is $\text{Poisson}(2\lambda)$. Averaging a Poisson over a Gamma posterior gives a negative binomial. Here the shape is 30 and the success probability is $\beta/(\beta+t)=10/12$.`,
          String.raw`The mean is $t\alpha/\beta=2\times30/10=6$, the same as the plug-in. The variance is $t\alpha/\beta+t^2\alpha/\beta^2=6+4\times0.3=7.2$, compared with 6 for the Poisson plug-in. The extra 1.2 is the parameter uncertainty.`,
          String.raw`The upper tail shows the effect: $P(N>12)\approx0.0162$ for the predictive against $0.0088$ for $\text{Poisson}(6)$. The plug-in understates the exceedance probability by a factor of about 1.8.`,
          "The 99th percentile is 13 requests under the predictive and 12 under the plug-in. In a queue that is provisioned to the 99th percentile, that is one extra unit of capacity.",
          String.raw`The gap grows with the forecast horizon, because variance contains a term $t^2\alpha/\beta^2$ that is quadratic in $t$. For long horizons the rate uncertainty dominates and the Poisson noise matters less.`
        ],
        result: String.raw`Plan for a negative binomial with mean 6 and variance 7.2, not a Poisson(6): the 99th percentile is 13 and $P(N>12)\approx1.6\%$. The predictive keeps the same mean but fattens the tail, which is where service-level violations come from.`
      }
    ],
    takeaway: "Future trials can be independent given the parameter but dependent in the predictive distribution because they share an uncertain parameter.",
    practice: [
      {
        tag: "Real world · LLM evaluation",
        title: "Forecast the score on a larger benchmark from a small pilot",
        question: String.raw`A model answers 12 of 40 pilot questions correctly. With a uniform prior, forecast the number correct on 200 new questions of the same difficulty: give the mean, the standard deviation and a 90% interval, and compare with the naive binomial using $\hat p=0.3$.`,
        hint: "The posterior is Beta(13, 29). The count in 200 new items is beta-binomial.",
        answer: [
          String.raw`The posterior is $\text{Beta}(1+12,\,1+28)=\text{Beta}(13,29)$, with mean $13/42\approx0.310$.`,
          String.raw`The predictive count has mean $200\times0.310\approx61.9$. Its standard deviation is $\approx15.5$, from the beta-binomial formula with $\alpha+\beta=42$ and $n=200$.`,
          String.raw`The naive binomial with $\hat p=0.3$ gives mean 60 and sd $\sqrt{200\times0.3\times0.7}\approx6.5$. That sd is less than half of the predictive one.`,
          "The 90% predictive interval is about 38 to 89 correct answers, a very wide range. Most of the width is uncertainty about $p$ (the pilot has only 40 items), not sampling noise in the 200.",
          "The practical conclusion is that a pilot of 40 items cannot support a tight forecast, and the decision to run the big evaluation should rest on that width. The trap is to report the binomial interval and call the model reliably at 60 plus or minus 13."
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "Laplace's rule of succession and why trades are exchangeable, not independent",
        question: String.raw`A signal went up on each of the last $n=10$ days and you start from a uniform prior on the up-probability $p$. (a) What is the probability it is up tomorrow? (b) The next two days both up? (c) For a $\text{Beta}(8,4)$ posterior, show that the next two outcomes are positively correlated even though they are independent given $p$.`,
        hint: String.raw`After $n$ successes the posterior is $\text{Beta}(n+1,1)$. Two future outcomes share the same $p$.`,
        answer: [
          String.raw`After 10 ups the posterior is $\text{Beta}(11,1)$. Tomorrow's probability is its mean $11/12\approx0.917$. In general it is $(n+1)/(n+2)$, Laplace's rule.`,
          String.raw`Two more ups have probability $E[p^2]=\dfrac{11\cdot12}{12\cdot13}=\dfrac{11}{13}\approx0.846$. This is greater than $(11/12)^2\approx0.840$, and equals the sequential product $\tfrac{11}{12}\times\tfrac{12}{13}$ because after one more up the posterior becomes $\text{Beta}(12,1)$.`,
          String.raw`For $\text{Beta}(8,4)$ we have $P(\text{both up})=E[p^2]=\dfrac{8\cdot9}{12\cdot13}\approx0.4615$ while $P(\text{up})^2=(2/3)^2\approx0.4444$. The covariance is $E[p^2]-E[p]^2=\text{Var}(p)\approx0.0171>0$.`,
          "The outcomes are exchangeable and conditionally independent, but not marginally independent: seeing one up raises the belief in p and hence the next up. The trap is to multiply marginal probabilities when computing the chance of a run, which understates runs and, for a risk manager, understates the chance of a joint loss."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Parameter uncertainty grows quadratically over the horizon",
        question: String.raw`A strategy's annual return is $\mathcal N(\mu,\sigma^2)$ with $\sigma=15\%$ and the posterior for the mean is $\mu\mid D\sim\mathcal N(8\%,4\%^2)$. What is the probability of a loss next year under the plug-in and under the posterior predictive? What about the cumulative return over 10 years, assuming the same $\mu$ applies in every year?`,
        hint: String.raw`Predictive variance is $\sigma^2+\tau^2$ for one year. For $T$ years with a shared $\mu$, the sum has variance $T\sigma^2+T^2\tau^2$.`,
        answer: [
          String.raw`One year, plug-in: $P(\text{loss})=\Phi(-8/15)\approx0.297$. Predictive: the sd is $\sqrt{225+16}\approx15.52$, so $P(\text{loss})=\Phi(-8/15.52)\approx0.303$. The difference is small because $\tau\ll\sigma$.`,
          String.raw`Ten years: the cumulative mean is 80%. The plug-in sd is $\sqrt{10}\times15\approx47.4$, so $P(\text{loss})=\Phi(-80/47.4)\approx0.046$.`,
          String.raw`With a shared unknown $\mu$, the variance is $T\sigma^2+T^2\tau^2=2250+1600=3850$, so the sd is $\approx62.0$ and $P(\text{loss})=\Phi(-80/62.0)\approx0.099$. The probability of a 10-year loss more than doubles.`,
          String.raw`The reason is that independent yearly noise grows like $\sqrt T$, but a common error in $\mu$ accumulates like $T$. Over long horizons the uncertainty about the mean dominates, which is why long-horizon risk estimates based on a point estimate of expected return are too optimistic.`,
          "A caveat: the answer assumes the same mean in every year and normal returns. If the mean can change over time (regime shifts), uncertainty grows even more."
        ]
      }
    ]
  },
  "c:markov-chain-monte-carlo": {
    intro: "Markov chain Monte Carlo (MCMC) makes a sequence of dependent draws whose long-run distribution is a target such as a posterior. A Markov chain chooses its next state using only its current state. Metropolis–Hastings proposes a move and accepts it with a probability that corrects for both target density and proposal asymmetry.",
    formula: String.raw`a(x,x')=\min\!\left(1,\frac{\pi(x')q(x\mid x')}{\pi(x)q(x'\mid x)}\right),\qquad \widehat{\mathbb E_\pi[h]}=\frac1m\sum_{t=1}^{m}h(X_t)`,
    visual: {kind:"flow",steps:["Begin at current state x","Propose a candidate","Accept or retain x","Record the resulting state"],caption:"Rejected proposals still produce a recorded draw; skipping those repeats changes the distribution."},
    examples: [
      {
        tag: "Interview · statistics",
        title: "Build a Metropolis chain on three states and verify it has the right stationary law",
        problem: String.raw`A target distribution on states $\{1,2,3\}$ is known only up to a constant, with weights $w=(1,2,5)$. A Metropolis sampler proposes one of the other two states uniformly at random and accepts with probability $\min(1,w_j/w_i)$. Write the transition matrix, show that it satisfies detailed balance with $\pi\propto w$, and say how fast the chain forgets its start.`,
        steps: [
          String.raw`The target is $\pi=w/8=(0.125,\,0.25,\,0.625)$. The sampler never needs the constant 8, only ratios of weights. That is the reason MCMC works for posteriors whose evidence integral is unknown.`,
          String.raw`The off-diagonal entries are $P_{ij}=\tfrac12\min(1,w_j/w_i)$. Row 1: $P_{12}=\tfrac12$ and $P_{13}=\tfrac12$ (both moves go uphill). Row 2: $P_{21}=\tfrac12\cdot\tfrac12=0.25$ and $P_{23}=0.5$. Row 3: $P_{31}=\tfrac12\cdot\tfrac15=0.1$ and $P_{32}=\tfrac12\cdot\tfrac25=0.2$.`,
          "Rejected proposals keep the chain in place, so the diagonal is whatever is left to make each row sum to 1: $P_{11}=0$, $P_{22}=0.25$, $P_{33}=0.7$.",
          String.raw`Detailed balance asks $\pi_iP_{ij}=\pi_jP_{ji}$. For states 1 and 2: $0.125\times0.5=0.0625=0.25\times0.25$. For states 2 and 3: $0.25\times0.5=0.125=0.625\times0.2$. For states 1 and 3: $0.125\times0.5=0.0625=0.625\times0.1$. All three hold.`,
          String.raw`Detailed balance implies stationarity, since $\sum_i\pi_iP_{ij}=\sum_i\pi_jP_{ji}=\pi_j$. Direct check: $\pi P=(0.125,0.25,0.625)$.`,
          String.raw`The eigenvalues of $P$ are $1,\,0.2,\,-0.25$. The second largest magnitude is 0.25, so the distance to $\pi$ shrinks by about a factor of 4 per step.`
        ],
        result: String.raw`The chain has transition matrix with rows $(0,\,0.5,\,0.5)$, $(0.25,\,0.25,\,0.5)$, $(0.1,\,0.2,\,0.7)$, it satisfies detailed balance with $\pi=(0.125,0.25,0.625)$ and mixes at rate 0.25 per step. The same acceptance rule works on a continuous posterior where only the unnormalized density is available.`
      },
      {
        tag: "Real world · Bayesian modeling",
        title: "How many independent draws are in 10,000 sticky MCMC samples?",
        problem: String.raw`A Metropolis sampler for a posterior with standard deviation 0.05 returns 10,000 draws whose autocorrelation at lag $k$ looks like $0.9^{k}$. Your colleague reports the posterior mean with a Monte Carlo standard error of $0.05/\sqrt{10{,}000}=0.0005$. Is that right? Compute the effective sample size and the correct standard error, and decide what to do.`,
        steps: [
          String.raw`For a stationary chain the variance of the sample mean is $\dfrac{\sigma^2}{m}\,\tau$ with the integrated autocorrelation time $\tau=1+2\sum_{k\ge1}\rho_k$. The factor $\tau$ says how many correlated draws are worth one independent draw.`,
          String.raw`With $\rho_k=0.9^k$ the sum is geometric: $\sum_{k\ge1}0.9^k=0.9/0.1=9$. So $\tau=1+2\times9=19$, which equals $(1+\rho)/(1-\rho)$ for an AR(1)-like chain.`,
          String.raw`The effective sample size is $m/\tau=10{,}000/19\approx526$. The correct Monte Carlo standard error is $0.05/\sqrt{526}\approx0.0022$, which is $\sqrt{19}\approx4.4$ times larger than the colleague's figure.`,
          String.raw`This agrees with a simulation of a unit-variance AR(1) chain with $\rho=0.9$: across 400 replications the sample mean of 10,000 draws had a standard deviation of about 0.043, against $\sqrt{19/10{,}000}=0.0436$ from the formula and $0.01$ for independent draws. Scaling by the posterior sd 0.05 gives $0.0022$.`,
          String.raw`Thinning does not fix this: it discards information and keeps the same $\tau$ per unit of computation. The remedy is a better sampler (a tuned proposal scale, reparameterization or Hamiltonian Monte Carlo), plus several dispersed chains to check convergence with $\hat R$.`
        ],
        result: "The effective sample size is about 526, not 10,000, and the standard error of the mean is about 0.0022. Reporting the naive 0.0005 understates the Monte Carlo error by more than 4 times. A posterior mean reported to four decimals is only justified if the effective sample size supports it."
      }
    ],
    takeaway: "Check several chains, including between-chain agreement, effective sample size and sampler warnings. Many recorded draws are not necessarily many effectively independent draws.",
    practice: [
      {
        tag: "Interview · statistics",
        title: "Run four Metropolis steps by hand for a standard normal target",
        question: String.raw`The target is $\pi(x)\propto e^{-x^2/2}$ with a symmetric random-walk proposal. The chain is at $x=0.5$. The next four proposals are $1.5,\,-0.4,\,2.9,\,0.3$, and the uniform draws used for acceptance are $0.30,\,0.60,\,0.05,\,0.80$. Write the chain's states and explain the role of rejected moves.`,
        hint: String.raw`Accept when the uniform draw is below $\min(1,\pi(x')/\pi(x))$. A rejection repeats the current state in the output.`,
        answer: [
          String.raw`Step 1: from $0.5$ to $1.5$, the ratio is $e^{-(2.25-0.25)/2}=e^{-1}\approx0.368$. Since $0.30<0.368$, accept. The state is $1.5$.`,
          "Step 2: from $1.5$ to $-0.4$, the ratio is $e^{-(0.16-2.25)/2}=e^{1.045}>1$, so the acceptance probability is 1. Accept. The state is $-0.4$.",
          String.raw`Step 3: from $-0.4$ to $2.9$, the ratio is $e^{-(8.41-0.16)/2}=e^{-4.125}\approx0.0162$. Since $0.05>0.0162$, reject and stay at $-0.4$.`,
          String.raw`Step 4: from $-0.4$ to $0.3$, the ratio is $e^{-(0.09-0.16)/2}\approx1.036>1$, so accept. The state is $0.3$.`,
          String.raw`The recorded chain is $1.5,\,-0.4,\,-0.4,\,0.3$ with mean $0.25$. The trap is to drop the rejected step: the repeated $-0.4$ is part of the sample, because a point with higher density should be visited more often. Deleting repeats biases the sample toward the tails.`
        ]
      },
      {
        tag: "Interview · machine learning",
        title: "Why a log-scale random walk needs the Hastings correction",
        question: String.raw`The target is $\pi(x)=e^{-x}$ for $x>0$. A sampler proposes $x'=x\,e^{\varepsilon}$ with $\varepsilon\sim\mathcal N(0,s^2)$. Find the acceptance probability for the move $x=1\to x'=2$ and for $x=1\to x'=0.5$. What goes wrong if you use the symmetric formula?`,
        hint: String.raw`The proposal density in $x'$ is lognormal, so $q(x'\mid x)\propto 1/x'$ times a function of $\ln(x'/x)$ that is symmetric in $x\leftrightarrow x'$.`,
        answer: [
          String.raw`The proposal density is $q(x'\mid x)=\dfrac{1}{x's\sqrt{2\pi}}\exp\!\big(-\tfrac{(\ln x'-\ln x)^2}{2s^2}\big)$. The exponent is symmetric in $x$ and $x'$, but the prefactor is not, so $q(x\mid x')/q(x'\mid x)=x'/x$.`,
          String.raw`The acceptance ratio is $\dfrac{\pi(x')}{\pi(x)}\cdot\dfrac{x'}{x}$. For $1\to2$: $e^{-1}\times2\approx0.736$. For $1\to0.5$: $e^{0.5}\times0.5\approx0.824$.`,
          String.raw`The symmetric formula would give $e^{-1}\approx0.368$ for the first move and $e^{0.5}\to1$ (capped) for the second. It pushes the chain toward small $x$ and the stationary distribution is wrong, because the proposal makes large jumps upward from large $x$ but only small jumps downward from small $x$.`,
          String.raw`An equivalent view is to run a plain random walk on $y=\ln x$, whose target density is $\pi(e^y)e^y$: the extra $e^y$ Jacobian is exactly the Hastings factor $x'/x$. This is why positive parameters are sampled on the log scale, and why forgetting the Jacobian is a common bug in hand-written samplers.`
        ]
      },
      {
        tag: "Real world · Bayesian modeling",
        title: "Tune a random-walk Metropolis scale for a 50-parameter posterior",
        question: String.raw`A hierarchical model has about 50 roughly Gaussian, roughly unit-scale posterior coordinates. Your sampler uses a proposal of $\mathcal N(0,s^2I)$ with $s=1$ on every coordinate and its acceptance rate is far below 1%. What scale and acceptance rate does the standard theory recommend, and how does the cost grow with dimension?`,
        hint: String.raw`For a Gaussian target in $d$ dimensions with proposal sd $s=\ell/\sqrt d$, the acceptance rate is $2\Phi(-\ell/2)$ and efficiency is maximized near $\ell\approx2.38$.`,
        answer: [
          String.raw`With $s=1$ the scaled step is $\ell=s\sqrt d=\sqrt{50}\approx7.07$, so the acceptance rate is $2\Phi(-3.54)\approx0.0004$. The mean log acceptance ratio is $-ds^2/2=-25$: nearly every proposal is rejected.`,
          String.raw`The optimal $\ell\approx2.38$ gives $s=2.38/\sqrt{50}\approx0.337$ and an acceptance rate of $2\Phi(-1.19)\approx0.234$. That 23.4% is the classic optimal-scaling result for random-walk Metropolis in high dimensions.`,
          "The steps are small ($0.34$ against a posterior sd of 1), so the chain needs about $d$ steps to move a distance comparable to the posterior width. The cost per independent sample grows roughly in proportion to $d$, on the order of 50 times more iterations than in one dimension.",
          "Hamiltonian Monte Carlo uses gradients to make long informed moves and its cost grows like $d^{1/4}$ (about 2.7 for $d=50$). This is the main reason Stan and PyMC use NUTS by default.",
          "The theory assumes a roughly Gaussian target with similar scales, so with strongly correlated or differently scaled coordinates use a mass matrix or reparameterization. Adaptive tuning of the scale should happen only during warm-up, because adapting forever breaks the chain's Markov property."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "The sampler that never crosses: a bimodal posterior and a misleading R-hat",
        question: String.raw`The target is $\tfrac12\mathcal N(-5,1)+\tfrac12\mathcal N(5,1)$. A random-walk Metropolis sampler with step sd 1 is started at $-5$. Estimate how often it can cross between modes, say what four chains started at $-5$ would report for the mean and for $\hat R$, and propose fixes.`,
        hint: "Evaluate the target density at the saddle between modes and look at how much probability mass lies near it.",
        answer: [
          String.raw`The density at $x=0$ is $2e^{-12.5}\approx7.5\times10^{-6}$ times the peak density, and only about $3\times10^{-5}$ of the probability mass lies in $|x|<1$. A proposal from $-5$ to $-2.5$ is accepted with probability only $0.044$, and proposals that land nearer 0 are accepted with rapidly shrinking probability.`,
          "In a simulation of $10^6$ steps from $-5$ with step sd 1, the chain crossed zero only 4 times, so it spends long stretches in a single mode. With step sd 4 (acceptance about 0.32) it crossed about 19,900 times in the same number of steps, which shows how strongly the step size controls mixing.",
          String.raw`Four chains all started at $-5$ would each report a mean near $-5$ and a within-chain variance near 1. Their between-chain variance is about 0, so $\hat R\approx1$ and every standard diagnostic looks perfect, but the true mean is 0 and the true variance is 26.`,
          "The fix for the diagnostic is to start chains at overdispersed points and to look at trace plots across modes. Fixes for the sampler are parallel tempering (swap states between chains run on flattened versions of the target), larger or mixture proposals, or reparameterizing to remove the multimodality.",
          "The lesson is that convergence diagnostics detect disagreement between chains, not missing modes. They can never certify that every region of the posterior was found."
        ]
      }
    ]
  },
  "c:probabilistic-programming-with-pymc": {
    intro: "Probabilistic programming lets you write a generative model: describe uncertain parameters and then how observations would be generated from them. In PyMC you specify distributions in a model context, mark data as observed, use pm.sample to infer the posterior and use pm.sample_posterior_predictive to simulate outcomes from the fitted model.",
    formula: String.raw`p\sim\operatorname{Beta}(1,1),\qquad K\mid p\sim\operatorname{Binomial}(n,p),\qquad p\mid(K=k)\sim\operatorname{Beta}(1+k,1+n-k)`,
    visual: {kind:"flow",steps:["Define prior and observed likelihood","Check prior predictions","Sample and diagnose posterior","Simulate posterior predictions"],caption:"Prior predictive checks probe assumptions before conditioning; posterior predictive checks probe fit after conditioning."},
    examples: [
      {
        tag: "Interview · data science",
        title: "Check a PyMC regression against its closed-form posterior",
        problem: String.raw`You write a PyMC model for $y_i=b\,x_i+\varepsilon_i$ with $\varepsilon_i\sim\mathcal N(0,1)$ (known noise) and prior $b\sim\mathcal N(0,1)$, using data $x=(1,2,3)$, $y=(1.2,1.9,3.3)$. The interviewer asks what the sampler should return, how it relates to ridge regression, and how you would know the code is correct.`,
        steps: [
          "In PyMC the model is three lines inside a model context: define b with pm.Normal and prior mean 0 and sd 1, define the observed node as pm.Normal with mean b times x, sd 1 and the data attached through the observed argument, then call pm.sample. The analytic answer gives a ground truth to test against.",
          String.raw`The log posterior is $-\tfrac12\big[b^2+\sum_i(y_i-bx_i)^2\big]$ plus a constant. This is quadratic in $b$ with precision $1+\sum x_i^2=1+14=15$.`,
          String.raw`The linear term is $\sum x_iy_i=1.2+3.8+9.9=14.9$, so the posterior mean is $14.9/15\approx0.993$ and the posterior sd is $1/\sqrt{15}\approx0.258$. The 95% interval is about $(0.487,\,1.499)$.`,
          String.raw`The least-squares slope is $14.9/14\approx1.064$. The posterior mean is the ridge estimate $\sum x_iy_i/(\sum x_i^2+\lambda)$ with $\lambda=\sigma^2/\tau^2=1$, which is shrunk toward the prior mean 0. The MAP estimate equals the ridge solution, and the posterior adds the uncertainty.`,
          "Validation: the sampler's posterior mean and sd must match $0.993$ and $0.258$ within Monte Carlo error (the effective sample size matters), and the divergence count must be 0. Simulating data from known parameters and checking that the interval covers the truth in about 95% of fits tests the whole workflow."
        ],
        result: String.raw`The posterior for $b$ is $\mathcal N(0.993,\,0.258^2)$, the ridge-shrunk version of the least-squares slope 1.064 with $\lambda=1$. Always compare a probabilistic program against a conjugate special case before trusting it on a model without a closed form.`
      },
      {
        tag: "Real world · retail experimentation",
        title: "Partial pooling across stores: shrink a noisy store more than a well-measured one",
        problem: String.raw`A retailer measures a conversion uplift at many stores. Across stores, true uplifts are $\mathcal N(\mu=5\%,\,\tau=2\%)$. Store A is small and noisy: it measured 12% with standard error 3%. Store B is large: 7% with standard error 0.5%. A hierarchical PyMC model is fitted. What does it report for each store, and why do we prefer it to separate estimates?`,
        steps: [
          String.raw`For a store with estimate $y_j$ and standard error $s_j$, the posterior given $\mu$ and $\tau$ is normal with mean $\mu+B_j(y_j-\mu)$, where the pooling weight on the store's data is $B_j=\tau^2/(\tau^2+s_j^2)$.`,
          String.raw`Store A: $B=0.0004/(0.0004+0.0009)\approx0.308$, so the posterior mean is $0.05+0.308\times0.07\approx0.0715$ (7.15%), with sd $\sqrt{1/(1/\tau^2+1/s^2)}\approx1.66\%$.`,
          String.raw`Store B: $B=0.0004/(0.0004+0.000025)\approx0.941$, so the posterior mean is $0.05+0.941\times0.02\approx0.0688$ (6.88%), with sd about $0.49\%$.`,
          String.raw`The raw gap between the stores was 5 points (12% against 7%). After pooling it is 0.27 points, and Store A's interval of about $7.15\%\pm3.3\%$ comfortably covers Store B's estimate. The data cannot distinguish the stores.`,
          String.raw`In a real fit, $\mu$ and $\tau$ also have priors (for example a half-normal on $\tau$). With few groups the posterior of $\tau$ is wide, which makes the geometry funnel-shaped, so write the model in non-centered form $\theta_j=\mu+\tau z_j$ with $z_j\sim\mathcal N(0,1)$ to avoid divergences.`
        ],
        result: String.raw`The hierarchical model reports about 7.15% for Store A and 6.88% for Store B, in place of 12% and 7%. Noisy stores are pulled toward the population mean in proportion to their noise, which reduces false winners from small samples. The shrinkage strength is itself learned from the data through $\tau$.`
      }
    ],
    takeaway: "Validate the model with prior and posterior predictive checks, and inspect chain diagnostics. Correct code and a fitting routine do not guarantee a reasonable model or reliable sampling.",
    practice: [
      {
        tag: "Real world · customer analytics",
        title: "Poisson model with an exposure offset",
        question: String.raw`A subscription product records 18 cancellations over 12 customer-years of exposure. You model events as $\text{Poisson}(\lambda\times\text{exposure})$ with $\lambda\sim\text{Gamma}(2,1)$ per customer-year. What posterior should PyMC reproduce, and why must exposure enter the model?`,
        hint: "Treat exposure as a known multiplier in the Poisson mean. The Gamma prior is conjugate, so the posterior is available in closed form.",
        answer: [
          String.raw`The likelihood is $\lambda^{18}e^{-12\lambda}$ up to constants, so the posterior is $\text{Gamma}(2+18,\,1+12)=\text{Gamma}(20,13)$ in shape and rate.`,
          String.raw`The posterior mean is $20/13\approx1.538$ cancellations per customer-year. The maximum-likelihood rate is $18/12=1.5$, and the posterior mean is slightly higher because the prior mean of 2 pulls it up. The 94% interval is about $(0.96,\,2.25)$.`,
          "In PyMC the observed node would be a Poisson distribution whose mean is the rate times the exposure, with the observed count attached. Checking that the sampled mean is near 1.54 and the interval near 0.96 to 2.25 confirms the model is wired correctly.",
          "Leaving exposure out would treat 18 events as 18 events per unit of time, and the rate would be wrong by a factor of 12. With customers observed for different lengths of time, exposure (or an offset on the log scale in a regression) is essential."
        ]
      },
      {
        tag: "Interview · data science",
        title: "A prior predictive check shows that a vague prior is not harmless",
        question: String.raw`You fit a logistic regression with a standardized feature and put $\beta\sim\mathcal N(0,10^2)$ on its coefficient, thinking it is uninformative. What does this prior imply about the predicted probabilities when the feature is 1, and what would you change?`,
        hint: String.raw`Simulate $\beta$ from the prior and push it through the sigmoid. A logit of 5 corresponds to a probability of about 0.993.`,
        answer: [
          String.raw`When the feature equals 1, the logit is $\beta$. $\sigma(5)=0.9933$ and $\sigma(-5)=0.0067$. The prior gives $P(|\beta|>5)=2\Phi(-0.5)\approx0.617$.`,
          "So the prior says that, before seeing data, a one-standard-deviation change in the feature moves the probability below 0.7% or above 99.3% with probability 62%. That is not vague: it concentrates the prior predictive distribution near 0 and 1 and it asserts that the feature is nearly deterministic.",
          String.raw`A weakly informative prior such as $\mathcal N(0,1.5^2)$ has $P(|\beta|>5)=2\Phi(-3.33)\approx0.0009$ which puts about 95% of its mass on odds ratios between roughly 0.05 and 20 per standard deviation, which matches typical effects.`,
          "A prior predictive check, which means sampling from the model with no data and plotting the implied outcomes, catches this before fitting. With a lot of data the likelihood overrides the prior, but with small samples, rare events or separation, an overly wide prior yields extreme estimates and slow sampling."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Divergences and the funnel: centered versus non-centered parameterization",
        question: String.raw`In a hierarchical model with $\theta_j\sim\mathcal N(\mu,\tau^2)$ for $J=8$ groups, NUTS reports many divergent transitions when the data are weak. Explain the geometry, quantify the scale mismatch, and write the reparameterization that fixes it. When does the centered form still win?`,
        hint: String.raw`Look at how the conditional spread of $\theta_j$ depends on $\tau$, and what step size a gradient-based sampler can use in the neck and in the mouth of the funnel.`,
        answer: [
          String.raw`Given $\tau$, each $\theta_j$ has sd $\tau$. If the posterior of $\log\tau$ spans from $-2$ to $2$, the conditional sd ranges from $e^{-2}\approx0.135$ to $e^{2}\approx7.39$, a factor of about 55 in each of the 8 coordinates.`,
          String.raw`The joint density is therefore a funnel: wide where $\tau$ is large and narrow where it is small. A step size small enough to resolve the neck is far too small for the mouth, and a step size suited to the mouth overshoots in the neck, which produces divergent transitions.`,
          String.raw`The non-centered parameterization writes $\theta_j=\mu+\tau z_j$ with $z_j\sim\mathcal N(0,1)$ and samples $(\mu,\tau,z)$. The prior on $z$ does not depend on $\tau$, so the funnel disappears and the sampler can use one step size.`,
          "When the data per group are very informative (small standard errors), the likelihood pins each theta down regardless of tau, so the centered form is better and the non-centered one creates a funnel in the opposite direction. The practical advice is to try both and compare divergences and effective sample size, and to avoid raising the target acceptance rate as the only fix."
        ]
      }
    ]
  },
  "c:variational-inference-and-the-elbo": {
    intro: "Variational inference approximates a difficult posterior by a simpler family of distributions q. It chooses the member that minimizes a discrepancy called KL divergence from q to the posterior. Maximizing the evidence lower bound (ELBO) does this without needing the exact evidence.",
    formula: String.raw`\mathcal L(q)=\mathbb E_q[\log p(D,Z)-\log q(Z)],\qquad \log p(D)=\mathcal L(q)+D_{\rm KL}(q\|p(Z\mid D))`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Derive the ELBO and verify the gap equals a KL divergence on a toy model",
        problem: String.raw`An interviewer asks you to derive the evidence lower bound, then to check it on a model with a binary latent $z$, prior $P(z=1)=0.5$, and likelihoods $p(x\mid z=0)=0.1$ and $p(x\mid z=1)=0.6$ for the observed $x$. Evaluate the ELBO for $q=(0.5,0.5)$ and for the exact posterior.`,
        steps: [
          String.raw`Introduce any $q(z)$ with support covering the posterior and apply Jensen's inequality to the concave log: $$\log p(x)=\log\mathbb E_q\!\Big[\frac{p(x,z)}{q(z)}\Big]\ge\mathbb E_q\!\big[\log p(x,z)-\log q(z)\big]=\mathcal L(q).$$`,
          String.raw`The gap is exact: $\log p(x)-\mathcal L(q)=D_{\mathrm{KL}}(q\,\|\,p(z\mid x))\ge0$. So maximizing $\mathcal L$ over $q$ minimizes the KL divergence to the posterior without ever computing the evidence $p(x)$.`,
          String.raw`The toy evidence is $p(x)=0.5\times0.1+0.5\times0.6=0.35$, so $\log p(x)\approx-1.0498$, and the posterior is $(P(z{=}0),P(z{=}1))=(0.1429,\,0.8571)$.`,
          String.raw`For $q=(0.5,0.5)$: $\mathcal L=0.5\ln\frac{0.05}{0.5}+0.5\ln\frac{0.30}{0.5}=0.5(-2.3026)+0.5(-0.5108)\approx-1.4067$. The gap is $-1.0498-(-1.4067)=0.3569$, which equals $D_{\mathrm{KL}}(q\|\text{posterior})=0.5\ln\frac{0.5}{0.1429}+0.5\ln\frac{0.5}{0.8571}\approx0.3569$.`,
          String.raw`The second standard form is $\mathcal L=\mathbb E_q[\log p(x\mid z)]-D_{\mathrm{KL}}(q\|p(z))$: reconstruction minus a regularizer. At $q=$ posterior the first term is $-0.7668$ and the KL to the prior is $0.2830$, giving $-1.0498$, the exact log evidence, so the bound is tight.`
        ],
        result: "The ELBO of the uniform $q$ is about $-1.407$, which is $0.357$ nats below the log evidence $-1.050$, and the gap is exactly the KL divergence from $q$ to the posterior. The exact posterior attains the bound. The reconstruction-minus-KL form of the ELBO is the loss that VAEs minimize."
      },
      {
        tag: "Real world · generative modeling",
        title: "Read a VAE's per-dimension KL to detect posterior collapse",
        problem: String.raw`A VAE for images has a 3-dimensional latent with a standard normal prior. For one image the encoder outputs means $\mu=(0.5,-1.0,0.0)$ and standard deviations $\sigma=(0.8,0.5,1.0)$. Compute the KL term of the ELBO for each dimension and in total, and say what the pattern suggests for training.`,
        steps: [
          String.raw`For a Gaussian $\mathcal N(\mu,\sigma^2)$ against $\mathcal N(0,1)$ the KL divergence is closed form: $$D_{\mathrm{KL}}=\tfrac12\big(\sigma^2+\mu^2-1-\ln\sigma^2\big).$$ This is what lets the VAE use an analytic KL term and a sampled reconstruction term.`,
          String.raw`Dimension 1: $\tfrac12(0.64+0.25-1-\ln0.64)=\tfrac12(-0.11+0.4463)\approx0.168$ nats.`,
          String.raw`Dimension 2: $\tfrac12(0.25+1-1-\ln0.25)=\tfrac12(0.25+1.3863)\approx0.818$ nats.`,
          String.raw`Dimension 3: $\sigma=1$ and $\mu=0$ give exactly 0 nats. The total is $\approx0.986$ nats.`,
          "Dimension 3 has matched the prior exactly, so it carries no information about the input: the decoder receives noise on that coordinate. Dimensions with KL near 0 for every image are called collapsed (inactive) units.",
          String.raw`Training uses the reparameterization $z=\mu+\sigma\varepsilon$ with $\varepsilon\sim\mathcal N(0,I)$, so gradients flow through the sampled latent back to the encoder's $\mu$ and $\sigma$. The per-example loss is the reconstruction error plus the sum of these three KL terms, and a $\beta$ weight on the KL term trades reconstruction quality against how close the latents stay to the prior.`
        ],
        result: "The KL terms are about 0.168, 0.818 and 0 nats, 0.986 in total. The pattern shows two active dimensions and one collapsed one. Collapse of many dimensions (with a powerful autoregressive decoder, for example) is addressed with KL annealing, free-bits constraints or a weaker decoder."
      }
    ],
    takeaway: "A better ELBO only ranks candidates under this objective on the same model and data. A restrictive family can miss multiple modes, dependence or tail uncertainty.",
    practice: [
      {
        tag: "Real world · generative modeling",
        title: "Why the reparameterization trick matters: gradient variance in numbers",
        question: String.raw`You need $\nabla_\mu\,\mathbb E_{z\sim\mathcal N(\mu,1)}[z^2]$ at $\mu=1$ from samples. Compare the pathwise (reparameterization) estimator with the score-function estimator: give each estimator's mean and variance, and explain which one a VAE uses.`,
        hint: String.raw`Write $z=\mu+\varepsilon$ and differentiate $z^2$ directly. The score-function estimator is $f(z)\,\nabla_\mu\log q(z)$, which for a unit normal has score $z-\mu$.`,
        answer: [
          String.raw`The true value is $\frac{d}{d\mu}(\mu^2+1)=2\mu=2$.`,
          String.raw`The pathwise estimator is $\frac{\partial}{\partial\mu}(\mu+\varepsilon)^2=2z$. Its mean is $2\mu=2$, and its variance is $4\text{Var}(z)=4$.`,
          String.raw`The score-function estimator is $z^2(z-\mu)$ and it is also unbiased with mean 2. With $z=1+\varepsilon$, the second moment is $E[\varepsilon^2+4\varepsilon^4+\varepsilon^6+4\varepsilon^3+2\varepsilon^4+4\varepsilon^5]=1+12+15+6=34$, so the variance is $34-4=30$.`,
          "The variance is 7.5 times larger for the score-function estimator, which means about 7.5 times more samples for the same accuracy, and the gap grows with dimension. A VAE uses the pathwise estimator for continuous latents. For discrete latents it needs a score-function estimator with baselines, or a relaxation such as Gumbel-softmax."
        ]
      },
      {
        tag: "Interview · machine learning",
        title: "Forward versus reverse KL when fitting a Gaussian to a bimodal target",
        question: String.raw`The target is $p=\tfrac12\mathcal N(-3,1)+\tfrac12\mathcal N(3,1)$. Variational inference minimizes $D_{\mathrm{KL}}(q\|p)$ over Gaussians $q$. Compare the single-Gaussian fit it finds with the moment-matched Gaussian $\mathcal N(0,10)$, using both KL directions.`,
        hint: String.raw`Reverse KL $D(q\|p)$ penalizes $q$ for placing mass where $p$ is small. Forward KL $D(p\|q)$ penalizes $q$ for missing mass where $p$ is large.`,
        answer: [
          String.raw`A single Gaussian placed on one mode, $q\approx\mathcal N(3,1)$, has $D_{\mathrm{KL}}(q\|p)\approx0.689$, close to $\ln2\approx0.693$. The cost is $\ln2$ because $q$ covers only half of $p$'s mass and is otherwise matched.`,
          String.raw`The moment-matched Gaussian has mean 0 and variance $1+9=10$. Its reverse KL is $D_{\mathrm{KL}}(q\|p)\approx0.938$, worse than the one-mode fit, because it puts a lot of mass in the valley where $p$ is almost zero.`,
          String.raw`Numerical minimization of the reverse KL confirms the optimum near $\mathcal N(3.0,\,1.02^2)$ with value $0.689$ (or its mirror image). VI is mode-seeking and underestimates the posterior's spread.`,
          String.raw`The forward direction reverses the verdict: $D_{\mathrm{KL}}(p\|\mathcal N(3,1))\approx8.31$ but $D_{\mathrm{KL}}(p\|\mathcal N(0,10))\approx0.462$. Moment matching minimizes the forward KL, which is mass-covering. This difference is why mean-field VI gives overconfident intervals while expectation propagation does not.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Mean-field variational inference shrinks the variance of a correlated posterior",
        question: String.raw`The exact posterior over $(\theta_1,\theta_2)$ is $\mathcal N(0,\Sigma)$ with unit variances and correlation 0.9. Find the optimal mean-field Gaussian $q=q_1q_2$ under $D_{\mathrm{KL}}(q\|p)$, and compare the variance of $\theta_1+\theta_2$ under $p$ and under $q$.`,
        hint: String.raw`For a Gaussian target, the optimal factor variances are the reciprocals of the diagonal of the precision matrix $\Lambda=\Sigma^{-1}$, and the means are exact.`,
        answer: [
          String.raw`The precision matrix is $\Lambda=\dfrac1{1-0.81}\begin{pmatrix}1&-0.9\\-0.9&1\end{pmatrix}\approx\begin{pmatrix}5.263&-4.737\\-4.737&5.263\end{pmatrix}$.`,
          String.raw`The mean-field optimum has $q_i=\mathcal N(0,1/\Lambda_{ii})$, so each variance is $1/5.263=0.19$ and each sd is $0.436$. The true marginal sd is 1, so VI underestimates each marginal spread by more than a factor of 2.`,
          String.raw`Under the exact posterior, $\text{Var}(\theta_1+\theta_2)=1+1+2(0.9)=3.8$. Under the mean-field fit it is $0.19+0.19=0.38$, ten times smaller. A 95% interval for the sum has width $\approx7.64$ under $p$ and $\approx2.42$ under $q$.`,
          "The reason is that minimizing KL(q || p) heavily penalizes q for placing mass outside p's thin diagonal ridge, and independent coordinates can only avoid that by contracting. The mean is correct, but any quantity that depends on correlations (sums, differences, predictions) gets wrong uncertainty. Remedies are full-rank or normalizing-flow approximations, or checking a VI posterior against MCMC on a subset."
        ]
      }
    ]
  },
  "c:bayesian-a-b-testing": {
    intro: "A Bayesian A/B test starts with priors for each variant’s outcome rate, updates them with observed counts and compares the resulting posterior rates. You can estimate the probability that treatment beats control or exceeds a meaningful lift. A decision can also weigh the value of gains against the cost of deploying.",
    formula: String.raw`P(p_B-p_A>\delta\mid D)\approx\frac1S\sum_{s=1}^S\mathbf 1\{p_B^{(s)}-p_A^{(s)}>\delta\}`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Compute the probability that B beats A and the expected loss of each decision",
        problem: String.raw`An experiment gives A: 100 conversions out of 1,000 visitors, and B: 120 out of 1,000. With independent $\text{Beta}(1,1)$ priors, find the posterior probability that B has the higher rate, the mean and a 95% credible interval for the lift, and the expected loss of shipping B and of keeping A. Compare with a one-sided z-test.`,
        steps: [
          String.raw`The posteriors are $p_A\sim\text{Beta}(101,901)$ and $p_B\sim\text{Beta}(121,881)$. The difference $p_B-p_A$ has no simple closed form for these shapes, so integrate numerically or sample.`,
          String.raw`With 1,000 observations per arm, both posteriors are close to normal, so $p_B-p_A\approx\mathcal N(0.0200,\,0.0140^2)$, using $\sqrt{0.1\cdot0.9/1000+0.12\cdot0.88/1000}\approx0.01399$. Then $P(p_B>p_A)\approx\Phi(0.0200/0.01399)=\Phi(1.43)\approx0.924$. Exact integration gives 0.923.`,
          String.raw`Sampling two million draws gives a mean lift of $0.0200$ and a 95% credible interval of $(-0.0075,\,0.0475)$, so the interval includes zero and effects of a few points in either direction are plausible.`,
          String.raw`Expected loss is the average regret: $\mathbb E[\max(p_A-p_B,0)]\approx0.00048$ if we ship B (about 0.05 points of conversion) and $\mathbb E[\max(p_B-p_A,0)]\approx0.0204$ if we keep A (about 2 points).`,
          String.raw`The pooled two-proportion z-statistic is 1.43, giving a one-sided p-value of 0.076 and so $1-p\approx0.924$. With a flat prior and a lot of data, the Bayesian $P(B>A)$ and one minus the one-sided p-value agree closely. They answer different questions, though: the first is a probability about the parameter, the second a tail probability for the data under the null.`
        ],
        result: String.raw`$P(B>A)\approx0.92$, mean lift about 2 points, 95% interval $(-0.7,\,4.7)$ points. Shipping B risks an expected loss of 0.05 points, while keeping A forgoes 2 points on average. If shipping B costs little, the decision favors B even though the result would not clear a 95% significance bar.`
      },
      {
        tag: "Real world · e-commerce checkout",
        title: "Decide with a practical threshold and expected loss, not just P(B > A)",
        problem: "A checkout redesign is tested on 20,000 users per arm. A converted 1,000 users (5.0%), B converted 1,100 (5.5%). Engineering says the redesign is worth shipping only if the lift is at least 0.4 percentage points. Using Beta(1,1) priors, report the probability of any lift, the probability of a lift above 0.4 points, the expected loss of shipping B, and a recommendation.",
        steps: [
          String.raw`The posteriors are $\text{Beta}(1001,19001)$ and $\text{Beta}(1101,18901)$. The difference has mean $\approx0.0050$ and sd $\approx0.0022$, so $\delta=p_B-p_A$ is approximately $\mathcal N(0.0050,0.0022^2)$.`,
          String.raw`Draw $2\times10^6$ posterior pairs. The fraction with $\delta>0$ is $0.9875$, so the chance that B is better at all is about 98.8%.`,
          String.raw`The fraction with $\delta>0.004$ is $0.673$, and with $\delta>0.005$ it is $0.500$. So the probability of clearing the practical bar is about 67%, much lower than the 98.8% for any improvement.`,
          String.raw`The 90% credible interval for the lift is $(0.13,\,0.87)$ points, and the expected loss of shipping B is $\approx1\times10^{-5}$ (0.001 points), against 0.50 points for keeping A.`,
          "Which number drives the decision depends on the cost of being wrong. If shipping is cheap and reversible, an expected loss of 0.001 points justifies shipping. If it carries a large fixed cost that needs 0.4 points to pay back, a 67% probability is the more relevant figure, and a further week of traffic may be worth its price."
        ],
        result: "B is almost certainly better (98.8%), but the probability of reaching the 0.4-point business threshold is only 67%. The expected loss of shipping B is 0.001 points. Ship if reversal is cheap, or extend the test if the payback bar matters. Report all three numbers, not only $P(B>A)$."
      }
    ],
    takeaway: "Posterior improvement probability is not a p-value or a guarantee of practical impact. Check how the prior, experiment design and decision threshold affect the conclusion.",
    practice: [
      {
        tag: "Interview · data science",
        title: "How much does the prior matter with only 10 visitors per arm?",
        question: String.raw`A has 2 conversions out of 10 and B has 4 out of 10. Compute $P(p_B>p_A)$ under $\text{Beta}(1,1)$, $\text{Beta}(2,8)$ and $\text{Beta}(20,80)$ priors on both arms. Explain the pattern and what an experimentation platform should do.`,
        hint: "The posteriors add successes and failures to each prior, and a stronger prior keeps both arms closer to its mean, so their difference shrinks.",
        answer: [
          String.raw`Under $\text{Beta}(1,1)$ the posteriors are $\text{Beta}(3,9)$ and $\text{Beta}(5,7)$, and numerical integration gives $P(p_B>p_A)\approx0.819$.`,
          String.raw`Under $\text{Beta}(2,8)$ (prior mean 0.2, strength 10) they are $\text{Beta}(4,16)$ and $\text{Beta}(6,14)$ and the probability is $\approx0.776$.`,
          String.raw`Under $\text{Beta}(20,80)$ (strength 100) they are $\text{Beta}(22,88)$ and $\text{Beta}(24,86)$ and the probability is only $\approx0.631$. The prior contributes 100 pseudo-observations per arm against 10 real ones, so the data barely moves the arms apart.`,
          "With small samples the answer depends on the prior, so it should be disclosed and justified, ideally from historical experiments (empirical Bayes), and a sensitivity table like this one should accompany the decision. The trap is to quote 0.82 as if it were a property of the data alone."
        ]
      },
      {
        tag: "Real world · experimentation platform",
        title: "Peeking at a Bayesian dashboard still inflates false positives",
        question: "In an A/A test (both arms have a true rate of 10%) a team checks the dashboard every 500 users per arm, up to 10,000 per arm, and declares a winner as soon as $P(B>A)>0.95$ or $<0.05$. Estimate how often a \"winner\" is declared, compare with a single look at the end, and explain what is and is not broken.",
        hint: "A single look at 95% in either direction is wrong 10% of the time. Each extra look is another chance for noise to cross the threshold.",
        answer: [
          "With a single look at 10,000 users per arm, the chance that $P(B>A)$ falls outside $(0.05,0.95)$ is about 10%, matching the nominal two-sided rate.",
          "A simulation of 2,000 A/A experiments with 20 looks each found that about 40% of them stopped with a \"winner\". The posterior probability wanders as data accrue and, over 20 looks, it crosses the threshold in many experiments.",
          "What is not broken: for a fixed prior, the posterior at any stopping time is a legitimate summary of the data, and the stopping rule does not change the likelihood. What is broken is the claim that the procedure has a 10% false-positive rate when the truth is exactly no difference, which is the property many product teams assume.",
          "Remedies: decide the stopping rule in advance and calibrate its threshold by simulation to a target false-positive rate; use expected-loss or region-of-practical-equivalence rules with a minimum sample size; or use methods designed for continuous monitoring (always-valid inference). The mistake is treating a dashboard that is easy to peek at as if it were error-controlled."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Winner's curse with many variants",
        question: String.raw`Five variants and a control all have the same true rate of 10%, with 2,000 users each. The team ships the best-looking variant whenever its $P(\text{better than control})>0.95$ under a flat prior. How large is the average observed lift of the best variant, and how often does this rule trigger? How would you fix it?`,
        hint: "The best of five noisy estimates is biased upward. The expected maximum of 5 standard normal draws is about 1.16.",
        answer: [
          String.raw`The standard error of each arm's rate is $\sqrt{0.1\cdot0.9/2000}\approx0.0067$. The expected maximum of 5 independent standard normals is about 1.163, so the best variant sits about $1.163\times0.0067\approx0.0078$ above the arms' common mean.`,
          "The control is also noisy but its expectation is at the common mean, so the average observed lift of the best variant over control is about 0.78 percentage points (simulation: 0.79), even though every true lift is 0.",
          "The rule triggers in about 16% of experiments (simulation), against 5% for a single pre-chosen variant. Choosing the best of five without correction more than triples the rate of false winners.",
          "Fixes: use a hierarchical model that shrinks all variant effects toward a common mean, use P(best) over all arms with a higher threshold, or apply a decision rule calibrated by simulation for the number of arms. The reported lift of a selected winner should be shrunk, because the selection itself creates optimism."
        ]
      }
    ]
  },
  "c:gaussian-processes-overview": {
    intro: "A Gaussian process is a distribution over functions, specified so the function values at any finite set of inputs have a joint Gaussian distribution. A mean function gives their baseline and a kernel gives the covariance between pairs of inputs. Conditioning on observations yields predictions and uncertainties for unobserved inputs.",
    formula: String.raw`f\sim\mathcal{GP}(m,k),\qquad (f(x_1),\ldots,f(x_n))^\top\sim\mathcal N(m_X,K),\quad K_{ij}=k(x_i,x_j)`,
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Compute a GP posterior mean and variance by hand with two training points",
        problem: String.raw`A GP with zero mean and RBF kernel $k(x,x')=\exp(-(x-x')^2/2)$ (length scale 1, signal variance 1) is conditioned on $y(0)=0$ and $y(1)=1$ with observation noise variance $0.01$. Predict the latent function value at $x_*=0.5$ with its uncertainty, and compare with the noise-free case.`,
        steps: [
          String.raw`The kernel values are $k(0,1)=e^{-1/2}\approx0.6065$ and $k(0,0.5)=k(1,0.5)=e^{-1/8}\approx0.8825$. The noisy Gram matrix is $A=K+\sigma_n^2I=\begin{pmatrix}1.01&0.6065\\0.6065&1.01\end{pmatrix}$.`,
          String.raw`The conditioning formulas are $\mu_*=k_*^{\top}A^{-1}y$ and $\sigma_*^2=k(x_*,x_*)-k_*^{\top}A^{-1}k_*$. The inverse has $A^{-1}\approx\begin{pmatrix}1.5486&-0.9300\\-0.9300&1.5486\end{pmatrix}$ (determinant 0.6522).`,
          String.raw`The weights are $\alpha=A^{-1}y=(-0.930,\,1.549)$. The mean is $\mu_*=0.8825\times(-0.930+1.549)\approx0.5459$, which is $0.5459$ times $(y_0+y_1)$ by the symmetry of the test point.`,
          String.raw`The variance is $1-k_*^{\top}A^{-1}k_*=1-0.9635\approx0.0365$, so the predictive sd of the latent function is $0.191$. A new noisy observation at 0.5 would add the noise variance: $0.0365+0.01=0.0465$.`,
          "Without noise the weights change: mean $0.5493$ and variance $0.0305$. The noise-free GP interpolates the data exactly and is a little more confident. Noise makes the GP smooth the data, which is why noise variance acts like a regularizer."
        ],
        result: String.raw`The posterior at $x_*=0.5$ is $\mathcal N(0.546,\,0.191^2)$ for the latent function, down from prior variance 1. The posterior mean is a weighted sum of the training targets, the variance falls with each informative neighbor, and the formulas are the same for any kernel and any number of points.`
      },
      {
        tag: "Real world · hyperparameter tuning",
        title: "Pick the next training run with expected improvement from a GP surrogate",
        problem: "You are tuning a learning rate for a model by Bayesian optimization, maximizing validation accuracy. The best accuracy so far is 0.82. A GP surrogate predicts three candidates: A with mean 0.80 and sd 0.10, B with mean 0.78 and sd 0.30, C with mean 0.84 and sd 0.02. Which has the highest expected improvement, and which would a probability-of-improvement rule choose?",
        steps: [
          String.raw`For a Gaussian prediction with mean $\mu$ and sd $\sigma$, the improvement over the best value $f^*$ is $\max(f-f^*,0)$. Its expectation has closed form: $$\text{EI}=(\mu-f^*)\Phi(z)+\sigma\varphi(z),\qquad z=\frac{\mu-f^*}{\sigma}.$$`,
          String.raw`Candidate A has $z=(0.80-0.82)/0.10=-0.2$, giving $\text{EI}=(-0.02)(0.4207)+0.10(0.3910)\approx0.0307$. Its mean is below the incumbent, so the whole value comes from the chance that the true accuracy is higher than predicted.`,
          String.raw`Candidate B has $z=-0.04/0.30\approx-0.133$, giving $\text{EI}=(-0.04)(0.4470)+0.30(0.3955)\approx0.1007$. The mean is lower still, but the sd of 0.30 means a wide spread of outcomes, including some far above 0.82.`,
          String.raw`Candidate C has $z=0.02/0.02=1$, giving $\text{EI}=0.02(0.8413)+0.02(0.2420)\approx0.0217$. It is very likely to improve, but only by about 0.02, which caps the benefit.`,
          String.raw`The probability of improvement is $\Phi(z)$: 0.421 for A, 0.447 for B and 0.841 for C. PI picks C, a nearly certain but tiny gain, while EI picks B, whose large uncertainty gives a modest chance of a large gain.`
        ],
        result: "EI chooses B (0.101) over A (0.031) and C (0.022), whereas PI chooses C. EI accounts for the size of the improvement and not only its probability, so it explores uncertain regions when the upside is large. In practice use a noise-aware version, since validation accuracy from one training run is noisy."
      }
    ],
    takeaway: "Kernel choice controls what structure transfers between inputs. Distinguish uncertainty about the latent function from the extra noise in a future observation.",
    practice: [
      {
        tag: "Real world · production ML",
        title: "When does an exact GP stop being practical?",
        question: "A team wants to fit an exact GP regressor to $n=10{,}000$ points, and later to $n=100{,}000$. Estimate the memory for the kernel matrix in float64 and the cost of the Cholesky factorization, then compare with a sparse (inducing-point) GP with $m=500$ inducing points.",
        hint: "The kernel matrix has $n^2$ entries of 8 bytes. Cholesky costs about $n^3/3$ floating-point operations. Sparse GPs cost $O(nm^2)$.",
        answer: [
          String.raw`For $n=10{,}000$: $10^8$ entries $\times8$ bytes $=0.8$ GB, and the Cholesky costs about $n^3/3\approx3.3\times10^{11}$ flops, which takes a few seconds to a minute on a modern machine. Exact GPs are feasible here.`,
          String.raw`For $n=100{,}000$: $10^{10}$ entries is 80 GB of memory and $3.3\times10^{14}$ flops, a thousand times more compute. It no longer fits on a single GPU and takes hours on a CPU.`,
          String.raw`With $m=500$ inducing points the cost is $O(nm^2)=10^5\times2.5\times10^5=2.5\times10^{10}$ flops, about 13,000 times less than the exact method at $n=100{,}000$, and memory is $O(nm)$, about 0.4 GB.`,
          "The price is an approximation: inducing points summarize the data, and with too few the model underestimates variance in regions far from them. Alternatives include structured kernel interpolation, local GPs and conjugate-gradient solvers with GPU kernel matrix-vector products. Always report the approximation used, since downstream uncertainty depends on it."
        ]
      },
      {
        tag: "Interview · machine learning",
        title: "Why a hard-cutoff kernel is not a valid covariance function",
        question: String.raw`Consider $k(x,x')=\mathbf 1\{|x-x'|<1\}$, which says that nearby points have correlation 1 and far points have correlation 0. Show that it is not positive semidefinite by an explicit counterexample, and compare with $k(x,x')=e^{-|x-x'|}$ on the same inputs.`,
        hint: String.raw`Take three inputs $0,\,0.9,\,1.8$. A valid kernel's Gram matrix must have no negative eigenvalue, and $\text{Var}(\sum c_if(x_i))=c^{\top}Kc$.`,
        answer: [
          String.raw`At $x=0,\,0.9,\,1.8$ the cutoff kernel gives $K=\begin{pmatrix}1&1&0\\1&1&1\\0&1&1\end{pmatrix}$, because $|0-0.9|<1$, $|0.9-1.8|<1$ and $|0-1.8|\ge1$.`,
          String.raw`Its eigenvalues are $1-\sqrt2\approx-0.414,\ 1,\ 1+\sqrt2\approx2.414$. One is negative, so $K$ is not positive semidefinite.`,
          String.raw`The explicit violation: take $c=(1,-\sqrt2,1)$. Then $c^{\top}Kc=1+2+1-2\sqrt2-2\sqrt2=4-4\sqrt2\approx-1.657<0$, which would be the variance of $f(0)-\sqrt2f(0.9)+f(1.8)$, and a variance cannot be negative.`,
          String.raw`For the exponential (Ornstein-Uhlenbeck) kernel on equally spaced points $0,\,1,\,2$ the eigenvalues are $0.543,\,0.865,\,1.592$, all positive, as expected from a valid kernel (it is the Matern-1/2 kernel).`,
          "Practical consequence: build kernels from valid pieces (sums, products, compositions with valid kernels), since a hand-made similarity function can make the Cholesky factorization fail or, worse, produce negative predictive variances."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "What an RBF GP says far away from the data",
        question: String.raw`A zero-mean RBF GP (length scale 1, variance 1) is conditioned on one noise-free observation $y(0)=2$. Give the posterior mean and variance at distances $d=0.5,\,1,\,3$, and explain what this implies for extrapolation, for example forecasting beyond the training range.`,
        hint: String.raw`Conditioning on one noise-free point gives mean $k\,y$ and variance $1-k^2$ with $k=e^{-d^2/2}$.`,
        answer: [
          "The correlation at distance $d$ is $k=e^{-d^2/2}$. The posterior mean is $2k$ and the variance is $1-k^2$.",
          "At $d=0.5$: $k=0.8825$, mean $1.765$, variance $0.221$. At $d=1$: $k=0.6065$, mean $1.213$, variance $0.632$. At $d=3$: $k=0.0111$, mean $0.022$, variance $0.9999$.",
          String.raw`Far from the data the posterior reverts to the prior: mean near 0 and variance near 1. The 95% band there is $\pm1.96$, as wide as before any data. The GP is honest about not knowing, but its point forecast is the prior mean, not the trend.`,
          "For forecasting use a kernel that encodes structure: a linear or polynomial kernel for trends, a periodic kernel for seasonality, or a non-zero mean function. A zero-mean RBF GP predicts a return to the mean beyond about three length scales, which can badly mislead a time-series forecast."
        ]
      }
    ]
  }
});
