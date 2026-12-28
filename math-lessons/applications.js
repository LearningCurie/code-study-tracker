Object.assign(window.MATH_LESSONS, {
  "c:information-content-and-surprise": {
    intro: "An unlikely outcome tells you more when it happens than an almost certain one. Information content measures that surprise. With base-2 logarithms the unit is bits; with natural logarithms it is nats. The negative sign makes surprise nonnegative for probabilities at most one.",
    formula: String.raw`I(x)=-\log_2 p(x),\qquad I(x,y)=I(x)+I(y)\quad\text{for independent outcomes}`,
    examples: [
      {
        tag: "Interview · puzzle",
        title: "The 12-coin puzzle as an information-counting argument",
        problem: "Twelve coins look identical, but exactly one is either heavier or lighter than the others, and you do not know which. Using only a balance scale (three outcomes: left heavy, right heavy, balanced), what is the minimum number of weighings that guarantees you find the odd coin and learn whether it is heavy or light? Prove the lower bound with information theory and then show a first weighing that achieves it.",
        steps: [
          String.raw`Count the hypotheses. The odd coin can be any of 12 coins, and it can be heavy or light, so there are $12\times2=24$ equally likely states. Identifying the state requires $\log_2 24\approx4.585$ bits of information.`,
          String.raw`Count what one weighing can reveal. A balance has three outcomes, so one weighing delivers at most $\log_2 3\approx1.585$ bits, and only when the three outcomes are equally likely. After $k$ weighings there are at most $3^k$ distinguishable outcome sequences.`,
          String.raw`Lower bound: two weighings distinguish at most $3^2=9<24$ states, so two is impossible. Three weighings allow $3^3=27\ge24$, so at least three are needed. The information ratio agrees: $4.585/1.585\approx2.89$, which rounds up to 3.`,
          String.raw`Achievability: weigh 4 coins against 4. If the scale balances, the odd coin is among the 4 unweighed coins, so 8 states remain (4 coins times heavy or light). If the left pan is heavy, then either one of the 4 left coins is heavy or one of the 4 right coins is light, again 8 states. The right-heavy case is symmetric, so every outcome leaves 8 states, and $8\le9$ fits in the remaining two weighings.`,
          String.raw`Contrast with weighing 6 against 6. The balanced outcome is now impossible (the odd coin is on the scale), and each unbalanced outcome leaves 12 states, so the outcome probabilities are $(0,\tfrac12,\tfrac12)$. That carries only 1 bit, and $12>9$ means two weighings cannot finish. The 4 versus 4 split sends $(\tfrac13,\tfrac13,\tfrac13)$ and extracts the full $\log_2 3$ bits.`,
          "General principle: a good question (a test, a split, a probe) is one whose outcome distribution has maximum entropy, because that is what extracts the most information per query."
        ],
        result: String.raw`At least 3 weighings are needed, since $\log_2 24\approx4.585$ bits cannot fit into $2\times1.585$ bits, and 3 suffice by opening with 4 versus 4, which leaves 8 equally likely states in every branch. Equal splits are optimal because they maximize the information per query.`
      },
      {
        tag: "Real world · log anomaly detection",
        title: "Surprise scores for log templates with smoothing",
        problem: String.raw`A log monitoring system has seen $N=1{,}000{,}000$ events drawn from $V=5000$ distinct message templates. It scores each new event by its surprise $-\log_2 p$, where $p=(c+1)/(N+V)$ uses add-one smoothing and $c$ is the template count. Compute the surprise of a very common template (count 250,000), a rare template seen 3 times, and a template never seen. How should the scores be used to flag anomalies?`,
        steps: [
          "The smoothed denominator is $N+V=1{,}005{,}000$. Smoothing is essential: without it, an unseen template would have $p=0$ and infinite surprise, which cannot be ranked or thresholded.",
          String.raw`Common template: $p=250{,}001/1{,}005{,}000\approx0.2488$, so surprise $=-\log_2 0.2488\approx2.007$ bits. This event carries almost no news.`,
          String.raw`Rare template with $c=3$: $p=4/1{,}005{,}000\approx3.98\times10^{-6}$, so surprise $\approx17.94$ bits. Never seen ($c=0$): $p=1/1{,}005{,}000\approx9.95\times10^{-7}$, so surprise $\approx19.94$ bits.`,
          String.raw`The scale is logarithmic, which is the point. Between the rare and the unseen template the probability changes by a factor of 4 (the ratio of counts $4:1$), which is only 2 bits. The jump from the common template to the rare one is about 16 bits, a factor of $2^{16}\approx65{,}000$ in probability.`,
          "Use in practice: per-event surprise is noisy, so the monitor sums surprise over a window of events and compares it with the baseline average, which is the entropy $H$ of the template distribution. A window whose mean surprise is well above $H$ signals a distribution shift such as an outage producing new error templates.",
          "A caveat: surprise ranks rarity, not harm. A harmless new deployment message is also unseen. Teams therefore combine surprise with severity levels and let the baseline counts be refreshed on a schedule."
        ],
        result: "The common template scores $2.0$ bits, the rare one $17.9$ bits and the unseen one $19.9$ bits. Windowed mean surprise relative to the baseline entropy is the alert signal, and smoothing keeps unseen events finite and rankable."
      }
    ],
    takeaway: "Surprise describes one realized outcome. Entropy averages it over a distribution and answers a different question.",
    practice: [
      {
        tag: "Real world · data compression",
        title: "Shannon code lengths versus an optimal Huffman code",
        question: String.raw`A source emits four symbols with probabilities $(0.4,0.3,0.2,0.1)$. Compute the entropy, the Shannon code lengths $\lceil-\log_2p\rceil$ with their average length and Kraft sum, and the Huffman code lengths with their average length. Which is better, and how close is it to the entropy bound?`,
        hint: String.raw`Huffman repeatedly merges the two smallest probabilities. Average length is $\sum p_i\ell_i$.`,
        answer: [
          String.raw`Entropy: $H=-\sum p\log_2p=0.4(1.322)+0.3(1.737)+0.2(2.322)+0.1(3.322)\approx1.846$ bits per symbol. No uniquely decodable code can average less than this.`,
          String.raw`Shannon lengths: $\lceil1.322\rceil=2$, $\lceil1.737\rceil=2$, $\lceil2.322\rceil=3$, $\lceil3.322\rceil=4$. Average $=0.8+0.6+0.6+0.4=2.4$ bits. Kraft sum $2^{-2}+2^{-2}+2^{-3}+2^{-4}=0.6875\le1$, so the lengths are feasible, but the sum below 1 shows wasted code space.`,
          "Huffman: merge $0.1+0.2=0.3$, then merge the two $0.3$ nodes to get $0.6$, then merge with $0.4$. The lengths become $(1,2,3,3)$, with average $0.4+0.6+0.6+0.3=1.9$ bits.",
          String.raw`The Huffman code is better (1.9 versus 2.4) and sits within the guaranteed window $H\le L<H+1$, namely $1.846\le1.9<2.846$. The remaining 0.054 bits of redundancy come from probabilities that are not powers of two. Arithmetic coding or coding blocks of symbols closes that gap, which is why modern compressors use arithmetic or ANS coding.`
        ]
      },
      {
        tag: "Interview · puzzle",
        title: "A guaranteed-guesses lower bound for Wordle",
        question: "A Wordle-style game has 2315 equally likely answers, and each guess returns one of $3^5=243$ colored feedback patterns. Compute the bits needed and the maximum bits per guess, then argue from pigeonhole counting how many guesses are needed in the worst case. Why does a real guess reveal less than the maximum?",
        hint: "A guess whose pattern is all-green is itself the answer. Count how many answers can share one feedback pattern after the first guess.",
        answer: [
          String.raw`Bits needed: $\log_2 2315\approx11.18$. Bits per guess are at most $\log_2 243\approx7.92$, so information theory alone says at least $11.18/7.92\approx1.41$, hence 2 informative guesses.`,
          String.raw`Pigeonhole for the worst case: after the first guess, the 2315 answers fall into at most 243 patterns, so some pattern holds at least $\lceil2315/243\rceil=10$ answers. If that pattern occurs, the second guess cannot be certain of being right, because it must separate 10 candidates, and only one candidate can be the guess itself.`,
          String.raw`So the worst case needs at least 3 guesses: two to narrow things down (since $243^2=59{,}049\ge2315$ allows identification after two feedbacks) and a third to submit the answer.`,
          "A real guess reveals less than 7.92 bits because the patterns are not equally likely. Most answers produce a few common patterns (mostly gray), so the outcome entropy is well below the log of 243. Good opening words are the ones that make the feedback distribution as flat as possible, which is the same principle as the 4 versus 4 coin split."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why additivity forces the logarithm",
        question: String.raw`Suppose a surprise function $I(p)$ is decreasing in $p$ and additive for independent events: $I(pq)=I(p)+I(q)$. Writing $a=I(1/2)$ and $b=I(1/3)$, use the facts $2^7<3^5<2^8$ and $2^{19}<3^{12}<2^{20}$ to bound $b/a$, and explain why this forces $I(p)=c\log(1/p)$.`,
        hint: "Additivity gives $I(2^{-n})=na$ and $I(3^{-m})=mb$. Then use monotonicity to sandwich $3^{-m}$ between powers of $2^{-1}$.",
        answer: [
          "By additivity, $I(2^{-n})=na$ and $I(3^{-m})=mb$. Since $I$ is decreasing, a smaller probability means a larger value.",
          String.raw`From $2^7<3^5<2^8$ we get $2^{-8}<3^{-5}<2^{-7}$, so $7a\le5b\le8a$ and $b/a\in[1.4,1.6]$.`,
          String.raw`From $2^{19}<3^{12}<2^{20}$ (that is, $524{,}288<531{,}441<1{,}048{,}576$) we get $19a\le12b\le20a$, so $b/a\in[1.583,1.667]$. The two intervals together give $b/a\in[1.583,1.6]$, which contains $\log_2 3=1.585$.`,
          String.raw`The same argument with powers of any bases $2^n$ and $3^m$ shrinks the interval to the single point $\log_2 3$. Repeating it for every integer base shows $I(p)/I(1/2)=\log_2(1/p)$ for rational $p$, and monotonicity extends it to all $p$. The constant $a$ only picks the unit: $a=1$ gives bits and $a=\ln2$ gives nats.`
        ]
      }
    ]
  },
  "c:entropy": {
    intro: "Entropy is the average surprise you expect before seeing an outcome. Weight each outcome's surprise by its probability. A fair coin leaves more uncertainty than a coin that nearly always lands heads.",
    formula: String.raw`H(P)=-\sum_{x:p(x)>0} p(x)\log_2 p(x)\quad\text{bits}`,
    visual: {kind:"plot",x:"probability of heads",y:"entropy (bits)",series:[{label:"Binary entropy",points:[[0,0],[0.05,0.286],[0.1,0.469],[0.2,0.722],[0.3,0.881],[0.4,0.971],[0.5,1],[0.6,0.971],[0.7,0.881],[0.8,0.722],[0.9,0.469],[0.95,0.286],[1,0]]}],caption:"A fair coin is hardest to predict and has the most entropy. At either endpoint the outcome is known."},
    examples: [
      {
        tag: "Interview · probability and information",
        title: "Entropy of the sum of two dice, with the chain rule",
        problem: String.raw`Two fair six-sided dice are rolled. Compute the entropy of the sum, compare it with the uniform bound $\log_2 11$ and with the entropy of the ordered pair, and explain what the gap means. Then give the average length of an optimal binary code for the sum.`,
        steps: [
          String.raw`The sums $2,\dots,12$ occur in $1,2,3,4,5,6,5,4,3,2,1$ ways out of 36. For a distribution with probabilities $n_s/36$ the entropy simplifies to $H=\log_2 36-\tfrac1{36}\sum_sn_s\log_2n_s$.`,
          String.raw`Compute $\sum n\log_2n$: the counts 2, 3, 4 and 5 each appear twice and the count 6 once, so $\sum=2(2)+2(4.755)+2(8)+2(11.610)+15.510\approx68.24$. Hence $\tfrac1{36}\sum\approx1.896$.`,
          String.raw`Therefore $H(\text{sum})=5.170-1.896\approx3.274$ bits. The uniform bound for 11 outcomes is $\log_2 11\approx3.459$ bits, which is higher because the sums are not equally likely: 7 is six times as likely as 2.`,
          String.raw`The ordered pair is uniform on 36 outcomes, so $H(\text{pair})=\log_2 36\approx5.170$ bits. By the chain rule $H(\text{pair})=H(\text{sum})+H(\text{pair}\mid\text{sum})$, so the conditional entropy is $5.170-3.274=1.896$ bits, exactly the quantity we subtracted. It is the average log of the number of ways to make the sum.`,
          String.raw`Optimal coding: a Huffman code for these 11 probabilities has total length $119$ over 36 outcomes, an average of $119/36\approx3.306$ bits. It lies inside $H\le L<H+1$, i.e. $3.274\le3.306<4.274$.`
        ],
        result: String.raw`$H(\text{sum})\approx3.274$ bits, less than $\log_2 11\approx3.459$ because the distribution is peaked. The gap to $\log_2 36=5.170$ is the conditional entropy $1.896$ bits, and the best binary code averages $3.306$ bits per roll.`
      },
      {
        tag: "Real world · fraud detection / decision trees",
        title: "Information gain for a decision-tree split on transaction data",
        problem: "A node holds 1000 card transactions, 100 of them fraudulent. Split A divides them into a group of 400 containing 90 fraud cases and a group of 600 containing 10. Split B divides them into two groups of 500 containing 60 and 40 fraud cases. Compute the information gain in bits of both splits, compare with the Gini gain for Split A, and say which split a tree would choose.",
        steps: [
          String.raw`Parent entropy: fraud rate $0.10$, so $H=-0.1\log_2 0.1-0.9\log_2 0.9=0.3322+0.1368\approx0.469$ bits.`,
          String.raw`Split A, left group: fraud rate $90/400=0.225$, so $H=0.225(2.152)+0.775(0.368)\approx0.769$ bits. Right group: rate $10/600=0.0167$, $H\approx0.122$ bits (it is almost pure).`,
          String.raw`The weighted child entropy is $0.4(0.769)+0.6(0.122)\approx0.381$, so $\mathrm{IG}_A=0.469-0.381\approx0.088$ bits.`,
          String.raw`Split B: rates $0.12$ and $0.08$, entropies $0.529$ and $0.402$, weighted $0.466$. Then $\mathrm{IG}_B\approx0.003$ bits, almost nothing, because both children still look like the parent.`,
          "Gini check for A: parent $2(0.1)(0.9)=0.18$. Children: $2(0.225)(0.775)=0.349$ and $2(0.0167)(0.983)=0.033$, weighted $0.159$. The gain is $0.021$. Split A wins under both criteria, and Gini and entropy usually agree on the ordering because both are concave impurity measures.",
          "Information gain equals the mutual information between the split indicator and the label. A gain of $0.088$ bits is about 19% of the 0.469 bits of uncertainty about the label, so the split resolves one fifth of it."
        ],
        result: "Split A gains about $0.088$ bits (Gini gain $0.021$), Split B about $0.003$ bits, so the tree chooses A. A split is useful when it sharply separates the classes, not merely when it makes two groups."
      }
    ],
    takeaway: "Define a zero-probability term as zero by its limit. The entropy of a distribution is not a probability and need not be below one.",
    practice: [
      {
        tag: "Real world · security",
        title: "Entropy of passwords and what it says about guessing",
        question: "Compare the entropy of an 8-character password drawn uniformly from 62 characters (letters and digits), a passphrase of 4 words from a 2048-word list, and a diceware passphrase of 6 words from 7776 words. How many guesses does an attacker need on average for the 8-character case? Why do human-chosen passwords have less entropy than these numbers suggest?",
        hint: String.raw`For a uniform choice among $N$ options, $H=\log_2N$ bits, and the mean number of guesses is $(N+1)/2$.`,
        answer: [
          String.raw`Eight characters from 62: $H=8\log_2 62=8(5.954)\approx47.6$ bits. Four words from 2048 ($=2^{11}$): $H=4\times11=44$ bits. Six diceware words: $H=6\log_2 7776=6(12.925)\approx77.5$ bits.`,
          String.raw`A uniform search over $N=62^8\approx2.18\times10^{14}$ choices needs on average $(N+1)/2\approx1.09\times10^{14}$ guesses, which is $2^{H-1}$ to a good approximation.`,
          "A diceware passphrase has about 30 bits more entropy, so it takes about a billion times more effort, and its words are easier to remember.",
          String.raw`Entropy describes the process that generates the secret, not the string itself. If people choose from predictable patterns ("Password1!"), the true distribution is highly peaked and its entropy (and the guessing work, for which entropy is only a proxy) is far below $\log_2N$. The numbers above hold only for truly random choices made by a computer or dice.`
        ]
      },
      {
        tag: "Interview · discrete distributions",
        title: "Entropy of a geometric random variable",
        question: "A server retries a request until it succeeds, each attempt succeeding with probability $p$, so the number of attempts is geometric: $P(k)=(1-p)^{k-1}p$. Derive the entropy in bits as $h_2(p)/p$, where $h_2$ is the binary entropy, and evaluate it for $p=1/2$ and $p=1/3$. Compare with the mean number of attempts.",
        hint: String.raw`Expand $-\log_2P(k)=-\log_2p-(k-1)\log_2(1-p)$ and use $E[k]=1/p$.`,
        answer: [
          String.raw`Take the expectation of $-\log_2P(k)=-\log_2p-(k-1)\log_2(1-p)$. With $E[k-1]=1/p-1=(1-p)/p$, we get $H=-\log_2p-\tfrac{1-p}{p}\log_2(1-p)$.`,
          String.raw`Put everything over $p$: $H=\dfrac{-p\log_2p-(1-p)\log_2(1-p)}{p}=\dfrac{h_2(p)}{p}$.`,
          String.raw`For $p=1/2$: $h_2=1$, so $H=1/(1/2)=2$ bits, and the mean is also 2 attempts. For $p=1/3$: $h_2(1/3)=0.9183$, so $H=0.9183\times3\approx2.755$ bits, while the mean is 3 attempts.`,
          "The geometric distribution is the maximum entropy distribution on the positive integers for a fixed mean, so any other retry-count distribution with mean 3 has entropy below 2.755 bits. A smaller $p$ (flakier server) makes the retry count both larger and more unpredictable."
        ]
      },
      {
        tag: "Interview · AI research (uncertainty in ensembles)",
        title: "Mixture entropy and the epistemic part of predictive uncertainty",
        question: "Fair mixing of two Bernoulli predictors $(0.9,0.1)$ and $(0.1,0.9)$ gives a predictive distribution. Compute its entropy and the average entropy of the two components, and interpret the gap. Then repeat for a three-member ensemble with predictions $0.9$, $0.8$ and $0.1$ for the first class. Which part is called aleatoric and which epistemic?",
        hint: String.raw`Total uncertainty is $H(\bar p)$, the aleatoric part is $\tfrac1M\sum_mH(p_m)$, and the difference is the epistemic part (Jensen gap).`,
        answer: [
          String.raw`Two-member case: the mixture is $(0.5,0.5)$, with $H=1$ bit. Each component has $H(0.9)\approx0.469$ bits, so the average is $0.469$.`,
          "The gap $1-0.469=0.531$ bits is the mutual information between the (random) member index and the outcome, which equals the Jensen-Shannon divergence. The members disagree completely, so the gap is large even though each member is confident.",
          String.raw`Three-member case: the mean prediction is $(0.9+0.8+0.1)/3=0.6$, so $H(0.6)\approx0.971$. The member entropies are $0.469$, $0.722$ and $0.469$, averaging $0.553$. The gap is $0.971-0.553=0.418$ bits.`,
          "Interpretation: the average member entropy is the aleatoric (irreducible, data) uncertainty, which every member agrees on. The gap is the epistemic uncertainty (model disagreement), which can shrink with more data. Because entropy is concave, the gap is always nonnegative, and this is how ensembles and Bayesian networks separate \"noisy input\" from \"model does not know\"."
        ]
      }
    ]
  },
  "c:cross-entropy": {
    intro: "Suppose real outcomes follow distribution $P$, but your prediction model reports probabilities $Q$. Cross-entropy is the average surprise the model assigns to outcomes drawn from $P$. In classification you can estimate it by averaging negative log probabilities of the observed labels.",
    formula: String.raw`H(P,Q)=-\sum_{x:p(x)>0}p(x)\ln q(x),\qquad \ell(q,y)=-\ln q(y)`,
    examples: [
      {
        tag: "Interview · deep learning",
        title: "Gradient of softmax plus cross-entropy is p minus y",
        problem: "A classifier outputs logits $z=(2,1,0.1)$ for three classes and the true class is the first. Compute the softmax probabilities and the cross-entropy loss in nats. Derive the gradient of the loss with respect to the logits, evaluate it, take one gradient step with learning rate 1 and show that the loss decreases.",
        steps: [
          String.raw`Exponentiate: $e^{2}=7.389$, $e^{1}=2.718$, $e^{0.1}=1.105$, with sum $11.212$. So $p=(0.659,\,0.2424,\,0.0986)$, and the loss is $-\ln p_1=-\ln0.659\approx0.417$ nats.`,
          String.raw`Derivation: for true class $y$, $L=-z_y+\ln\sum_je^{z_j}$. Differentiating, $\partial L/\partial z_k=-\mathbf 1[k=y]+e^{z_k}/\sum_je^{z_j}=p_k-y_k$, where $y$ is the one-hot target.`,
          String.raw`Evaluate: $\nabla_zL=p-y=(0.659-1,\ 0.2424,\ 0.0986)=(-0.341,\ 0.2424,\ 0.0986)$. The entries sum to zero, as they must, because adding a constant to all logits does not change the loss.`,
          "Sanity check with a finite difference: raising $z_1$ by $0.001$ changes the loss by about $-0.000341$, matching the first component to three digits.",
          String.raw`One step with learning rate 1: $z'=z-\nabla L=(2.341,\ 0.7576,\ 0.0014)$. The new probabilities are $(0.768,\,0.158,\,0.074)$ and the loss is $-\ln0.768\approx0.264<0.417$.`,
          String.raw`Why this matters: the error signal is bounded in $[-1,1]$ and is proportional to how wrong the prediction is, so there is no saturation. In practice, compute $\ln\sum e^{z_j}$ with the log-sum-exp trick (subtract $\max_jz_j$ first) to avoid overflow.`
        ],
        result: "$p=(0.659,0.242,0.099)$, loss $0.417$ nats, gradient $p-y=(-0.341,0.242,0.099)$. A step of size 1 moves the true-class probability to $0.768$ and the loss to $0.264$, confirming the gradient points downhill."
      },
      {
        tag: "Real world · LLM evaluation",
        title: "Bits per byte: comparing language models across tokenizers",
        problem: "Model A, with a 4-byte-per-token tokenizer on average, has a cross-entropy of 2.3 nats per token on a held-out corpus. Model B, with a finer tokenizer averaging 3 bytes per token, has 2.0 nats per token. Which model compresses the corpus better? Compute bits per byte for each and the implied compressed size relative to raw 8-bit text.",
        steps: [
          String.raw`Per-token losses are not comparable because the tokens are different units. Convert each loss to a per-byte quantity, which is tokenizer-independent: $\mathrm{bpb}=\dfrac{\text{nats per token}}{\ln2\cdot\text{bytes per token}}$.`,
          String.raw`Model A: $2.3/\ln2=3.318$ bits per token, and $3.318/4=0.8295$ bits per byte.`,
          String.raw`Model B: $2.0/\ln2=2.885$ bits per token, and $2.885/3=0.9618$ bits per byte.`,
          String.raw`Model A is better, despite its larger per-token loss, because each of its tokens covers more text. An arithmetic coder driven by model A would compress the corpus to $0.8295/8=10.4\%$ of its raw size, versus $12.0\%$ for model B.`,
          String.raw`The identity behind this: cross-entropy is exactly the expected code length when coding with the model, and the total number of bits for the corpus is $\sum_t(-\log_2q(x_t\mid x_{<t}))$ regardless of how the text was chopped into tokens.`
        ],
        result: String.raw`Model A: $0.830$ bits per byte; model B: $0.962$ bits per byte. Model A compresses better (about $10.4\%$ of raw size), so the model with the lower per-token loss is the worse one on a tokenizer-neutral comparison.`
      }
    ],
    takeaway: "The log is applied to the probability of the observed outcome, not to the probability of whichever outcome the model predicted most strongly.",
    practice: [
      {
        tag: "Real world · model training",
        title: "Label smoothing changes the optimal prediction",
        question: String.raw`With $K=4$ classes and smoothing $\varepsilon=0.1$, the training target for the true class is $0.925$ and for each other class is $0.025$. Compute the minimum cross-entropy and the loss for model predictions $(0.97,0.01,0.01,0.01)$ and for an overconfident $(0.999,0.00033,0.00033,0.00034)$. What does smoothing do to the optimum?`,
        hint: "Cross-entropy $H(p,q)$ is minimized over $q$ at $q=p$, where it equals $H(p)$ of the (smoothed) target.",
        answer: [
          String.raw`Minimum cross-entropy equals the entropy of the target: $H=-0.925\ln0.925-3(0.025)\ln0.025=0.0721+0.2767\approx0.349$ nats, reached at $q=p=(0.925,0.025,0.025,0.025)$.`,
          String.raw`Model $(0.97,0.01,0.01,0.01)$: $-[0.925\ln0.97+0.075\ln0.01]=0.0282+0.3454\approx0.374$ nats, which is $0.025$ above the optimum.`,
          String.raw`Overconfident model: $0.925(0.0010)+0.025(8.02)+0.025(8.02)+0.025(7.99)\approx0.601$ nats. The confident model is penalized heavily because it puts only $0.00033$ on classes that the target says deserve $0.025$.`,
          String.raw`Without smoothing the one-hot target is minimized only by pushing the true logit to infinity, which drives weights up and calibration down. With smoothing the optimum is a finite logit gap ($\ln(0.925/0.025)\approx3.6$), so confidence is capped and logits stay bounded.`
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Why classification uses cross-entropy rather than squared error",
        question: String.raw`A sigmoid output $\sigma(z)$ has target $y=1$ but a badly wrong logit $z=-5$. Compute the gradient with respect to $z$ for the cross-entropy loss $-\ln\sigma(z)$ and for the squared loss $(\sigma(z)-1)^2$. How large is the ratio, and what does it say about training?`,
        hint: String.raw`Use $\sigma'(z)=\sigma(1-\sigma)$. The cross-entropy gradient simplifies to $\sigma-y$.`,
        answer: [
          String.raw`At $z=-5$: $\sigma=1/(1+e^{5})\approx0.006693$, and $\sigma(1-\sigma)\approx0.006648$.`,
          String.raw`Cross-entropy: $\partial L/\partial z=\sigma-y=0.006693-1=-0.9933$. The squared loss gives $2(\sigma-y)\sigma(1-\sigma)=2(-0.9933)(0.006648)\approx-0.01321$.`,
          String.raw`The ratio is $0.9933/0.01321\approx75$. The squared-error gradient is tiny exactly when the model is confidently wrong, because the factor $\sigma(1-\sigma)$ vanishes in the saturated region.`,
          "So with squared loss a badly wrong sigmoid unit learns very slowly, while cross-entropy cancels the sigmoid derivative and keeps the full corrective signal. Cross-entropy is also the negative log-likelihood of a Bernoulli model, which makes it the maximum likelihood objective as well."
        ]
      },
      {
        tag: "Interview · AI research (noisy labels)",
        title: "The loss floor under symmetric label noise",
        question: String.raw`In a binary task a feature vector has clean posterior $P(y=1\mid x)=0.95$. Labels are flipped independently with probability $\varepsilon=0.10$. Compute the noisy posterior, the minimum achievable cross-entropy on noisy labels versus on clean labels, and show how to recover the clean posterior from a perfectly calibrated noisy-label model.`,
        hint: String.raw`The noisy posterior is $\tilde p=p(1-\varepsilon)+(1-p)\varepsilon$. The minimum cross-entropy is the entropy of the label distribution.`,
        answer: [
          String.raw`Noisy posterior: $\tilde p=0.95(0.9)+0.05(0.1)=0.855+0.005=0.86$.`,
          String.raw`Floor on noisy labels: $h(0.86)=-0.86\ln0.86-0.14\ln0.14=0.1297+0.2753\approx0.405$ nats. Floor on clean labels: $h(0.95)\approx0.1985$ nats. So noise doubles the unavoidable loss, and a model with loss 0.40 on noisy data is not underfit.`,
          String.raw`Recover: a calibrated model trained on noisy labels converges to $\tilde p$, and inverting the mixing formula gives $p=(\tilde p-\varepsilon)/(1-2\varepsilon)=(0.86-0.10)/0.80=0.95$.`,
          String.raw`The inversion requires $\varepsilon<1/2$ and a known (or estimated) flip rate, and it amplifies estimation error by $1/(1-2\varepsilon)=1.25$. This is the basis of forward-correction losses and of reading a training-loss plateau as label noise rather than a modeling failure.`
        ]
      }
    ]
  },
  "c:kl-divergence": {
    intro: "Kullback-Leibler (KL) divergence measures the extra average surprise from using model $Q$ when the outcomes really follow $P$. It compares the model probability with the actual probability at each outcome. The order matters because the expectation is over the first distribution.",
    formula: String.raw`D_{\mathrm{KL}}(P\Vert Q)=\sum_{x:p(x)>0}p(x)\ln\frac{p(x)}{q(x)}\ge0`,
    examples: [
      {
        tag: "Interview · statistics",
        title: "KL between two Gaussians, and its asymmetry",
        problem: String.raw`Let $P=\mathcal N(0,1)$ and $Q=\mathcal N(1,4)$ (variance 4). Derive the closed-form formula for $\mathrm{KL}(\mathcal N(\mu_1,\sigma_1^2)\,\|\,\mathcal N(\mu_2,\sigma_2^2))$, compute both $\mathrm{KL}(P\|Q)$ and $\mathrm{KL}(Q\|P)$, and explain why the two directions differ.`,
        steps: [
          String.raw`Start from $\mathrm{KL}(P\|Q)=E_P[\ln p(x)-\ln q(x)]$. For Gaussians, $\ln p(x)=-\ln\sigma_1-\tfrac{(x-\mu_1)^2}{2\sigma_1^2}+c$, and the constant $c$ cancels.`,
          String.raw`Take the expectation under $P$, using $E_P[(x-\mu_1)^2]=\sigma_1^2$ and $E_P[(x-\mu_2)^2]=\sigma_1^2+(\mu_1-\mu_2)^2$. The result is $\mathrm{KL}=\ln\dfrac{\sigma_2}{\sigma_1}+\dfrac{\sigma_1^2+(\mu_1-\mu_2)^2}{2\sigma_2^2}-\dfrac12$.`,
          String.raw`Forward: $\sigma_1=1$, $\sigma_2=2$, mean gap 1. $\mathrm{KL}(P\|Q)=\ln2+\dfrac{1+1}{8}-\tfrac12=0.6931+0.25-0.5=0.4431$ nats.`,
          String.raw`Reverse: $\sigma_1=2$, $\sigma_2=1$. $\mathrm{KL}(Q\|P)=\ln\tfrac12+\dfrac{4+1}{2}-\tfrac12=-0.6931+2.5-0.5=1.3069$ nats, three times larger.`,
          String.raw`Reason for the asymmetry: the expectation is taken under the first argument. $\mathrm{KL}(Q\|P)$ samples from the wide distribution, where $P$ has tiny density in the tails, so $\ln(q/p)$ is large there. Under $\mathrm{KL}(P\|Q)$ the samples are concentrated where $Q$ is reasonable. Equal variances give the symmetric value $(\mu_1-\mu_2)^2/(2\sigma^2)$.`,
          String.raw`Check by decomposition: the KL is a sum of a mean-mismatch term and a scale-mismatch term, and the scale term $\ln(\sigma_2/\sigma_1)+\sigma_1^2/(2\sigma_2^2)-\tfrac12$ is zero only when $\sigma_1=\sigma_2$. A model that is too narrow (large $\sigma_1/\sigma_2$) is penalized much more than one that is too wide, which is why overconfident predictive distributions score badly.`
        ],
        result: String.raw`$\mathrm{KL}(P\|Q)=0.443$ nats and $\mathrm{KL}(Q\|P)=1.307$ nats (a numerical integration agrees). The divergence is asymmetric, penalizing a model that puts mass where the reference does not.`
      },
      {
        tag: "Real world · RLHF / LLM alignment",
        title: "The KL penalty in RLHF and its closed-form optimal policy",
        problem: String.raw`A policy chooses among three responses. The reference model gives $\pi_{\mathrm{ref}}=(0.5,0.3,0.2)$ and the reward model gives rewards $r=(1,2,3)$. RLHF maximizes $E_\pi[r]-\beta\,\mathrm{KL}(\pi\|\pi_{\mathrm{ref}})$. Find the optimal policy for $\beta=1$, its reward and KL, and show how $\beta=0.5$ and $\beta=2$ change the picture.`,
        steps: [
          String.raw`The optimum has a closed form (a Lagrangian over the simplex): $\pi^*(y)\propto\pi_{\mathrm{ref}}(y)\,e^{r(y)/\beta}$. The reference is reweighted exponentially by reward, and $\beta$ is a temperature.`,
          String.raw`For $\beta=1$: the unnormalized weights are $0.5e^{1}=1.359$, $0.3e^{2}=2.217$, $0.2e^{3}=4.017$, with total $Z=7.593$. So $\pi^*=(0.179,\,0.292,\,0.529)$.`,
          String.raw`Reward: $E_{\pi^*}[r]=0.179+0.584+1.587\approx2.350$, versus $E_{\mathrm{ref}}[r]=0.5+0.6+0.6=1.7$ for the reference model.`,
          String.raw`KL: $\sum\pi^*\ln(\pi^*/\pi_{\mathrm{ref}})=0.179(-1.027)+0.292(-0.027)+0.529(0.973)\approx0.323$ nats. The objective is $2.350-0.323=2.027$, which equals $\beta\ln Z=\ln7.593=2.027$. The consistency of these two computations is a good check.`,
          String.raw`Changing $\beta$: at $\beta=0.5$ the policy is $(0.037,0.163,0.801)$ with KL $0.916$, so the model drifts far from the reference to chase reward. At $\beta=2$ the KL is only $0.084$ and the policy hugs the reference.`,
          "Practical meaning: the KL term acts as a trust region that prevents reward hacking, in which the policy exploits errors in an imperfect reward model by drifting into regions where the reward model is unreliable. It also keeps language fluency inherited from the reference model."
        ],
        result: String.raw`With $\beta=1$: $\pi^*=(0.179,0.292,0.529)$, expected reward $2.35$ (up from $1.7$) at a KL cost of $0.323$ nats. Smaller $\beta$ buys more reward at much more KL ($0.916$ at $\beta=0.5$), and larger $\beta$ stays close to the reference.`
      }
    ],
    takeaway: "KL is not a distance: it need not be symmetric and does not obey a triangle inequality. Lower is better when you compare models with a fixed target distribution.",
    practice: [
      {
        tag: "Real world · ML monitoring",
        title: "Population stability index is a symmetrized KL",
        question: String.raw`A model's score is binned into three buckets. At training time the bucket proportions were $e=(0.5,0.3,0.2)$, and in production they are $a=(0.4,0.3,0.3)$. Compute the population stability index $\mathrm{PSI}=\sum(a_i-e_i)\ln(a_i/e_i)$ and show it equals $\mathrm{KL}(a\|e)+\mathrm{KL}(e\|a)$.`,
        hint: String.raw`Expand $(a-e)\ln(a/e)=a\ln(a/e)+e\ln(e/a)$ and sum over bins.`,
        answer: [
          String.raw`Bin by bin: $(0.4-0.5)\ln0.8=0.0223$; $(0.3-0.3)\ln1=0$; $(0.3-0.2)\ln1.5=0.0405$. So $\mathrm{PSI}=0.0629$.`,
          String.raw`Expand: $(a_i-e_i)\ln\frac{a_i}{e_i}=a_i\ln\frac{a_i}{e_i}+e_i\ln\frac{e_i}{a_i}$. Summing over bins gives $\mathrm{KL}(a\|e)+\mathrm{KL}(e\|a)$.`,
          String.raw`Numerically, $\mathrm{KL}(a\|e)=0.4\ln0.8+0.3\ln1.5=-0.0893+0.1216=0.0324$ and $\mathrm{KL}(e\|a)=0.5\ln1.25+0.2\ln\tfrac23=0.1116-0.0811=0.0305$, and the two add to $0.0629$.`,
          "Using the common rule of thumb (below $0.1$ stable, $0.1$ to $0.25$ moderate shift, above $0.25$ major shift), this feature is stable. PSI is symmetric, so it is a convenient alert metric, but it depends on the binning and blows up when a bin has proportion near zero, so a floor such as $10^{-4}$ is applied."
        ]
      },
      {
        tag: "Interview · AI research (variational inference)",
        title: "Forward versus reverse KL on a bimodal target",
        question: String.raw`The target is the mixture $p=\tfrac12\mathcal N(-3,1)+\tfrac12\mathcal N(3,1)$. Fit a single Gaussian $q$ by minimizing $\mathrm{KL}(p\|q)$ and then $\mathrm{KL}(q\|p)$. Describe each solution, and compare $\mathrm{KL}(p\|q)$ and $\mathrm{KL}(q\|p)$ for the mode-seeking candidate $q=\mathcal N(3,1)$ and the moment-matched $q=\mathcal N(0,10)$.`,
        hint: "Minimizing the forward KL over Gaussians matches the mean and variance of $p$. The reverse KL is not convex in this family and has local optima at the modes.",
        answer: [
          String.raw`Forward KL (moment matching): the mean of $p$ is $0$ and its variance is $1+3^2=10$, so the optimum is $q=\mathcal N(0,\ \sigma^2=10)$ with $\mathrm{KL}(p\|q)\approx0.462$ nats. It covers both modes and puts most of its mass in the valley between them.`,
          String.raw`Reverse KL: the minimizer sits on one mode, about $\mathcal N(2.984,\ 1.023^2)$, with $\mathrm{KL}(q\|p)\approx0.689$, close to $\ln2=0.693$ (the cost of ignoring half of the mass). The mirrored solution is equally good, so the problem has two local optima.`,
          String.raw`Cross-check with $q=\mathcal N(3,1)$: $\mathrm{KL}(q\|p)=0.689$ is small, but $\mathrm{KL}(p\|q)=8.31$ is huge because $p$ places half its mass where $q$ is essentially zero. For $q=\mathcal N(0,10)$: $\mathrm{KL}(p\|q)=0.462$ but $\mathrm{KL}(q\|p)=0.938$ is larger than the mode-seeking value.`,
          "Rule: forward KL is mass-covering (it punishes $q=0$ where $p>0$), which suits maximum likelihood and density estimation. Reverse KL is mode-seeking (it punishes $q>0$ where $p=0$), which is why variational inference and the RLHF penalty yield sharp but possibly incomplete approximations."
        ]
      },
      {
        tag: "Real world · reinforcement learning",
        title: "Estimating KL from samples: the k1 and k3 estimators",
        question: String.raw`A policy $\pi=(0.6,0.4)$ is compared with the reference $\pi_{\mathrm{ref}}=(0.3,0.7)$ using single samples $x\sim\pi$. With $r=\pi_{\mathrm{ref}}(x)/\pi(x)$, the estimator $k_1=-\ln r$ and the estimator $k_3=(r-1)-\ln r$ are used. Compute the true KL, the values of both estimators for each outcome, and show both are unbiased with different variance.`,
        hint: String.raw`$E_\pi[r]=\sum_x\pi_{\mathrm{ref}}(x)=1$, which makes $k_3$ unbiased, and $k_3\ge0$ because $r-1\ge\ln r$.`,
        answer: [
          String.raw`True KL: $0.6\ln2+0.4\ln(0.4/0.7)=0.4159-0.2239\approx0.192$ nats. The ratios are $r=(0.5,\,1.75)$.`,
          String.raw`For $k_1=-\ln r$: $(0.693,\,-0.560)$. Expectation: $0.6(0.693)+0.4(-0.560)=0.192$, unbiased, but individual values can be negative even though KL is not.`,
          String.raw`For $k_3=r-1-\ln r$: $(0.5-1+0.693,\ 1.75-1-0.560)=(0.193,\ 0.190)$. Expectation: $0.6(0.1931)+0.4(0.1904)=0.192$, also unbiased because $E_\pi[r-1]=0$.`,
          String.raw`Variance: the standard deviation of $k_1$ is about $0.61$, while that of $k_3$ is about $0.0014$, a factor of 450 lower. Also $k_3\ge0$ always. The control variate $r-1$ cancels the noise in $-\ln r$, which is why RLHF code (for example GRPO-style training) estimates the KL penalty with $k_3$.`
        ]
      }
    ]
  },
  "c:cross-entropy-entropy-kl": {
    intro: "Cross-entropy contains two pieces. Entropy is the uncertainty already in the data. KL divergence is the extra loss for using a different probability model. This is why changing the model can reduce cross-entropy but cannot reduce the data's entropy.",
    formula: String.raw`H(P,Q)=H(P)+D_{\mathrm{KL}}(P\Vert Q)`,
    visual: {kind:"flow",steps:["Measure uncertainty in $P$","Add the mismatch cost from $Q$","Get the average log loss"],caption:"With the same target distribution, only the mismatch term changes when you change the prediction model."},
    examples: [
      {
        tag: "Interview · statistics",
        title: "Maximum likelihood is minimizing cross-entropy, which is minimizing KL",
        problem: "You flip a coin 10 times and see 7 heads. Show that the average negative log-likelihood of a Bernoulli model with parameter $q$ is the cross-entropy between the empirical distribution and the model. Compute it for $q=0.7$ and $q=0.5$ and decompose each value into entropy plus KL divergence. What does this say about maximum likelihood?",
        steps: [
          String.raw`The empirical distribution is $\hat p=(0.7,0.3)$. The average negative log-likelihood is $-\tfrac1{10}\sum_i\ln q(x_i)=-[0.7\ln q+0.3\ln(1-q)]$, which is exactly $H(\hat p,q)$.`,
          String.raw`The decomposition is $H(\hat p,q)=H(\hat p)+\mathrm{KL}(\hat p\|q)$. The entropy term depends only on the data, so the choice of $q$ affects only the KL term.`,
          String.raw`At $q=0.7$: $H(\hat p,q)=-0.7\ln0.7-0.3\ln0.3=0.2497+0.3612\approx0.6109$ nats. This equals $H(\hat p)$, so the KL term is zero.`,
          String.raw`At $q=0.5$: $H(\hat p,q)=\ln2=0.6931$ nats, so $\mathrm{KL}(\hat p\|q)=0.6931-0.6109=0.0823$ nats.`,
          String.raw`Over 10 flips the total log-likelihood differs by $10\times0.0823=0.823$ nats, so the data are $e^{0.823}\approx2.28$ times more likely under $q=0.7$ than under a fair coin.`,
          String.raw`Conclusion: maximizing likelihood, minimizing cross-entropy and minimizing $\mathrm{KL}(\hat p\|q)$ are the same problem, whose solution is $q=\hat p=0.7$. This is why every classifier trained with cross-entropy is performing maximum likelihood, and why the minimum value of the loss is the data entropy, not zero.`
        ],
        result: "Cross-entropy is $0.6109$ nats at $q=0.7$ (the entropy of the data) and $0.6931$ nats at $q=0.5$, a KL gap of $0.0823$ nats. Training with cross-entropy is maximum likelihood, which is KL minimization to the empirical distribution."
      },
      {
        tag: "Real world · ads ranking",
        title: "Normalized entropy: reading a log-loss against its irreducible floor",
        problem: "An ads click model is evaluated on traffic with a click-through base rate of 0.2. The model's log-loss is $0.45$ nats. Compute the entropy of the label, the normalized entropy (model loss divided by the loss of always predicting the base rate), and a lower bound on the mutual information between the features and the click that this model proves.",
        steps: [
          String.raw`The label entropy is $H(Y)=-0.2\ln0.2-0.8\ln0.8=0.3219+0.1785\approx0.5004$ nats. Predicting the constant $0.2$ for every impression achieves exactly this log-loss, so it is the baseline.`,
          String.raw`Normalized entropy: $\mathrm{NE}=0.45/0.5004\approx0.899$. Values below 1 mean the model beats the baseline, and the model has removed about $10.1\%$ of the baseline loss.`,
          String.raw`The loss reduction is $0.5004-0.45=0.0504$ nats per impression. Since no model's log-loss can fall below the true conditional entropy $H(Y\mid X)$, we have $I(X;Y)=H(Y)-H(Y\mid X)\ge0.5004-0.45=0.0504$ nats ($0.073$ bits).`,
          String.raw`Decomposition: model loss $=H(Y\mid X)+E_X[\mathrm{KL}(p(y\mid x)\|q(y\mid x))]$. Any gap between the model loss and the unknown true conditional entropy is miscalibration or model error, which is why calibration is checked separately.`,
          "Why normalize: log-loss depends strongly on the base rate. A loss of 0.45 is excellent on traffic with a click rate of 0.5 (where baseline is $0.693$) and poor on traffic with a rate of 0.05 (baseline $0.199$), whereas NE is comparable across segments and over time."
        ],
        result: String.raw`$H(Y)=0.500$ nats, $\mathrm{NE}=0.899$, and the features provably carry at least $0.050$ nats of information about the click. Normalized entropy reports a loss as a fraction of the baseline.`
      }
    ],
    takeaway: "The identity uses the same log base throughout. Cross-entropy across two different populations can change even when one model has not improved.",
    practice: [
      {
        tag: "Real world · ads ranking",
        title: "Normalized entropy per segment can reveal a model worse than its baseline",
        question: "A click model has log-loss $0.55$ nats on mobile traffic with base rate $0.3$, and log-loss $0.20$ nats on desktop traffic with base rate $0.05$. Compute the normalized entropy for each segment and decide which segment the model fails to improve on. By how many nats is it worse than the constant baseline?",
        hint: String.raw`The baseline loss of a segment is the binary entropy of its base rate. $\mathrm{NE}>1$ means worse than predicting that rate.`,
        answer: [
          String.raw`Mobile baseline: $h(0.3)=0.3(1.204)+0.7(0.357)=0.6109$ nats, so $\mathrm{NE}=0.55/0.6109=0.900$. Mobile is improved by about $10\%$.`,
          String.raw`Desktop baseline: $h(0.05)=0.05(2.996)+0.95(0.0513)=0.1498+0.0487\approx0.1985$ nats, so $\mathrm{NE}=0.20/0.1985\approx1.007$.`,
          "Desktop has NE above 1: the model is worse than a constant prediction of 5%, by $0.20-0.1985=0.0015$ nats per impression. Small, but it means the features add no information there, and the model's noise costs a little.",
          "Absolute loss would have made desktop look excellent (0.20 versus 0.55). The lesson is to always compare with the label entropy of the same slice, and to track NE per segment, since a good aggregate NE can hide a segment where the model is no better than the base rate."
        ]
      },
      {
        tag: "Interview · LLM evaluation",
        title: "What a perplexity improvement from 20 to 18 really means",
        question: "Two language models score perplexity 20 and 18 on a test set. Assume the true entropy rate of the text is 1.7 nats per token. Convert both to cross-entropy, compute each model's KL gap to the truth, and compare the relative improvement in loss with the relative improvement in KL. Why is the gain larger than it looks?",
        hint: String.raw`$\text{cross-entropy}=\ln\text{PPL}$, and cross-entropy equals entropy rate plus KL rate.`,
        answer: [
          String.raw`Cross-entropies: $\ln20=2.996$ nats and $\ln18=2.890$ nats. The difference is $0.105$ nats per token, a $3.5\%$ reduction in loss.`,
          String.raw`The KL gaps are cross-entropy minus the entropy rate $1.7$: $1.296$ and $1.190$ nats. The reduction in the gap is $0.105/1.296=8.1\%$, more than twice the loss reduction.`,
          "The entropy rate is a floor that no model can beat, so only the part above it is improvable. The headline loss number dilutes progress by including the irreducible randomness of language.",
          String.raw`The entropy rate is an assumption here (it cannot be measured exactly), so the KL numbers are illustrative. The comparison also needs the same tokenizer and test set, and a perplexity drop of 10% corresponds to $\ln(20/18)$ nats of average log-likelihood gain per token, a large effect over a long document.`
        ]
      },
      {
        tag: "Interview · AI research (misspecified models)",
        title: "Best constrained model: the projection of a distribution onto a family",
        question: String.raw`The true distribution is $P=(0.5,0.3,0.2)$. A restricted model must tie the first two probabilities: $Q=(\theta,\theta,1-2\theta)$. Find $\theta$ minimizing the cross-entropy, compute the minimum cross-entropy, $H(P)$ and the leftover KL, and interpret the optimum.`,
        hint: String.raw`Write $H(P,Q)=-0.8\ln\theta-0.2\ln(1-2\theta)$ and set the derivative to zero. Since $H(P)$ is fixed, this also minimizes KL.`,
        answer: [
          String.raw`The cross-entropy is $-0.5\ln\theta-0.3\ln\theta-0.2\ln(1-2\theta)=-0.8\ln\theta-0.2\ln(1-2\theta)$.`,
          String.raw`Derivative: $-0.8/\theta+0.4/(1-2\theta)=0$, so $0.8(1-2\theta)=0.4\theta$ and $\theta=0.4$. The model is $Q=(0.4,0.4,0.2)$. The function is convex in $\theta$, so this is the minimum.`,
          String.raw`The minimum cross-entropy is $-0.8\ln0.4-0.2\ln0.2=0.7330+0.3219\approx1.0549$ nats. The data entropy is $H(P)=1.0297$ nats, so the leftover is $\mathrm{KL}(P\|Q)=0.0252$ nats (check: $0.5\ln1.25+0.3\ln0.75=0.0253$).`,
          String.raw`The optimum averages $P$ within the tied cells, $\theta=(0.5+0.3)/2$. Maximum likelihood (and cross-entropy training) always finds the member of the model family closest to the data in $\mathrm{KL}(P\|\cdot)$. The residual is the misspecification error, which no amount of data removes.`
        ]
      }
    ]
  },
  "c:mutual-information": {
    intro: "Mutual information tells you how much knowing one variable reduces uncertainty about another, on average. Unlike correlation it can reflect nonlinear relationships. Think of it as comparing the observed joint probabilities with what you would see if the variables were independent.",
    formula: String.raw`I(X;Y)=D_{\mathrm{KL}}(P_{XY}\Vert P_XP_Y)=H(Y)-H(Y\mid X)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "How much information is a 55% hit rate? Mutual information and Kelly growth",
        problem: "A signal predicts the direction of a fair even-money bet correctly 55% of the time. Compute the mutual information between the signal and the outcome in bits, compare with signals that are right 51% and 60% of the time, and relate it to the optimal growth rate of capital with the Kelly criterion. How much would 1000 bets grow capital?",
        steps: [
          String.raw`Treat the outcome $Y$ as a fair bit (1 bit of uncertainty) and the signal as correct with probability $0.55$. Then $H(Y\mid X)=h_2(0.55)=0.9928$ bits, so $I(X;Y)=1-0.9928\approx0.00723$ bits.`,
          String.raw`Compare: at $0.51$ the information is $1-h_2(0.51)\approx0.000289$ bits and at $0.60$ it is $0.0290$ bits. Information grows with the square of the edge: $I\approx(2p-1)^2/(2\ln2)$, which gives $0.00721$ at $p=0.55$, matching the exact value.`,
          String.raw`Kelly: the bet fraction maximizing expected log-wealth on an even-money bet is $f^*=2p-1=0.1$. The growth rate is $g=0.55\ln1.1+0.45\ln0.9=0.05242-0.04741=0.00501$ nats per bet.`,
          String.raw`This is exactly the mutual information in nats: $0.00723\ln2=0.00501$. For even-money bets the optimal growth rate equals the information the signal carries about the outcome, a special case of the general result that capital growth is bounded by mutual information.`,
          String.raw`Over 1000 bets, $e^{1000\times0.00501}=e^{5.01}\approx150$, so capital grows by a factor of about 150 (a typical outcome, not just the mean), in the idealized setting of independent bets, known $p$, no costs and the exact Kelly fraction.`,
          "Realism check: small edges need many independent bets to matter, and an error in the estimated $p$ costs growth (over-betting is penalized more than under-betting). Practitioners therefore bet a fraction of Kelly."
        ],
        result: "$I=0.00723$ bits (0.000289 at 51%, 0.0290 at 60%), equal to the Kelly growth $0.00501$ nats per bet. An edge of 5 percentage points is worth about 0.7% of a bit, and information scales with edge squared."
      },
      {
        tag: "Real world · feature selection",
        title: "XOR with noise: zero single-feature information, large joint information",
        problem: String.raw`Two independent fair binary features $A$ and $B$ determine a label $Y=A\oplus B$ (exclusive or), flipped with probability $0.1$ by noise. Compute $I(A;Y)$, $I(B;Y)$ and $I(A,B;Y)$ in bits. What goes wrong in a feature selection method that ranks features one at a time by mutual information with the label?`,
        steps: [
          String.raw`Condition on $A$. Whatever value $A$ takes, $Y$ equals $B$ or its complement, and $B$ is a fair coin independent of $A$. So $Y$ is a fair bit given $A$, and $H(Y\mid A)=1=H(Y)$. Hence $I(A;Y)=0$. By symmetry $I(B;Y)=0$.`,
          String.raw`Condition on both. Given $(A,B)$ the label is the XOR flipped with probability $0.1$, so $H(Y\mid A,B)=h_2(0.1)=0.469$ bits.`,
          String.raw`Therefore $I(A,B;Y)=H(Y)-H(Y\mid A,B)=1-0.469=0.531$ bits, which is more than half of the label's uncertainty.`,
          String.raw`By the chain rule $I(A,B;Y)=I(A;Y)+I(B;Y\mid A)=0+0.531$. Information appears only when features are combined, which is a pure interaction.`,
          "A univariate screen (rank features by $I(X_j;Y)$ and keep the top ones) would give both $A$ and $B$ a score of zero and discard them. Linear models and greedy forward selection fail the same way. Interactions (genetic epistasis, feature crosses in ads) need pairwise screens, tree ensembles or neural networks."
        ],
        result: "$I(A;Y)=I(B;Y)=0$ but $I(A,B;Y)=0.531$ bits. Mutual information with individual features can miss interactions entirely, so univariate screening is unsafe when features act jointly."
      }
    ],
    takeaway: "Information is symmetric, but it does not say which variable causes the other. Estimating it from sparse data can give a misleading positive result even for independent variables.",
    practice: [
      {
        tag: "Real world · A/B analytics",
        title: "Mutual information of a contingency table and the G-test",
        question: String.raw`Of 1000 mobile users, 300 click, and of 1000 desktop users, 100 click. Compute the mutual information (in bits and nats) between device and click, what fraction of the click entropy it explains, the G statistic $G=2N\cdot\mathrm{MI}_{\text{nats}}$, and compare with Pearson's chi-square.`,
        hint: String.raw`$I=H(\text{click})-H(\text{click}\mid\text{device})$. Overall click rate is $400/2000=0.2$.`,
        answer: [
          String.raw`$H(\text{click})=h_2(0.2)=0.7219$ bits. The conditional entropy averages the two devices: $\tfrac12[h_2(0.3)+h_2(0.1)]=\tfrac12[0.8813+0.4690]=0.6752$ bits.`,
          String.raw`$I=0.7219-0.6752\approx0.0468$ bits, or $0.0324$ nats. It explains $0.0468/0.7219\approx6.5\%$ of the click uncertainty.`,
          String.raw`$G=2N\cdot\mathrm{MI}=2(2000)(0.03243)\approx129.7$, which has a chi-square distribution with $(2-1)(2-1)=1$ degree of freedom under independence, so $p$ is essentially zero.`,
          String.raw`Pearson's statistic uses expected counts of $200$ clicks and $800$ non-clicks per device: $\frac{100^2}{200}\cdot2+\frac{100^2}{800}\cdot2=100+25=125$. It agrees with $G$ closely, since for modest deviations the two are second-order equivalent. The point is that the MI can be tiny (0.047 bits) and still be hugely significant with large samples, so one should report effect size (MI) next to the significance.`
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Data processing inequality in a noisy pipeline",
        question: "A fair bit $X$ passes through a binary symmetric channel with flip probability $0.10$ to give $Y$, and then through a second channel with flip probability $0.18$ to give $Z$. Compute $I(X;Y)$, $I(Y;Z)$ and $I(X;Z)$, and verify the data processing inequality. What does it imply for feature learning?",
        hint: String.raw`Flips compose: the overall flip probability is $0.1(0.82)+0.9(0.18)$. A binary symmetric channel on a fair bit has $I=1-h_2(\text{flip})$.`,
        answer: [
          "$I(X;Y)=1-h_2(0.10)=1-0.469=0.531$ bits. Because $Y$ is also a fair bit, $I(Y;Z)=1-h_2(0.18)=1-0.680=0.320$ bits.",
          String.raw`The overall flip probability for $X\to Z$ is $0.1(0.82)+0.9(0.18)=0.082+0.162=0.244$, so $I(X;Z)=1-h_2(0.244)=1-0.801=0.198$ bits.`,
          String.raw`The data processing inequality requires $I(X;Z)\le\min\{I(X;Y),I(Y;Z)\}=0.320$, and indeed $0.198\le0.320$. Processing can only lose information about $X$, and here the two noisy stages compound.`,
          "Implications: no layer of a network can add information about the label that is not already in its input. Learning is about discarding irrelevant detail while keeping label information, which is the information bottleneck view. Preprocessing that is lossy (aggressive quantization or resizing) cannot be undone by a better model."
        ]
      },
      {
        tag: "Real world · feature selection",
        title: "Plug-in mutual information is biased upward for small samples",
        question: String.raw`Two independent continuous variables are each cut into 10 bins and $N=200$ samples are used to estimate mutual information by plug-in frequencies. The expected value is approximately $(R-1)(C-1)/(2N)$ nats. Compute it for the $10\times10$ table at $N=200$ and $N=2000$, and for a $4\times4$ table at $N=200$. Simulation gave about $0.237$, $0.0204$ and $0.0231$ nats. How do you correct for this?`,
        hint: String.raw`Under independence $2N\cdot\widehat{\mathrm{MI}}$ is approximately chi-square with $(R-1)(C-1)$ degrees of freedom, whose mean equals its degrees of freedom.`,
        answer: [
          String.raw`The statistic $G=2N\widehat{\mathrm{MI}}$ follows approximately $\chi^2_{(R-1)(C-1)}$ with mean $(R-1)(C-1)$, so $E[\widehat{\mathrm{MI}}]\approx(R-1)(C-1)/(2N)$.`,
          String.raw`For $10\times10$ at $N=200$: $81/400=0.2025$ nats (simulation $0.237$; the approximation is crude with only 2 samples per cell). At $N=2000$: $81/4000=0.02025$ (simulation $0.0204$). For $4\times4$ at $N=200$: $9/400=0.0225$ (simulation $0.0231$).`,
          "So a variable pair with no relationship shows apparent information of 0.2 nats, comparable to a genuine signal such as the earlier click example (0.032 nats). Ranking features by plug-in MI with many bins and few samples therefore favors high-cardinality features.",
          "Corrections: subtract the Miller-Madow term $(R-1)(C-1)/(2N)$, use fewer bins or a k-nearest-neighbor estimator, or calibrate with a permutation test: shuffle the labels many times and compare the observed MI with the shuffled distribution."
        ]
      }
    ]
  },
  "c:perplexity-of-language-models": {
    intro: "Perplexity is the exponential of a language model's average negative log probability per observed token. It behaves like an effective number of equally probable options. A model that puts probability one-quarter on each actual next token has perplexity 4.",
    formula: String.raw`\operatorname{PPL}=\exp\!\left(-\frac1T\sum_{t=1}^{T}\ln p(x_t\mid x_{<t})\right)`,
    examples: [
      {
        tag: "Interview · LLM evaluation",
        title: "Per-token versus per-word perplexity under different tokenizers",
        problem: "A subword model is evaluated on a test set of 1000 words that its tokenizer splits into 1300 tokens, with a total negative log-likelihood of 2600 nats. A word-level model scores a perplexity of 12 per word on the same text. Compute the subword model's per-token perplexity and per-word perplexity, and decide which model is better.",
        steps: [
          String.raw`Perplexity is the exponential of the average negative log-likelihood per unit: $\mathrm{PPL}=\exp(\mathrm{NLL}_{\text{total}}/n_{\text{units}})$. The unit (token or word) is part of the definition.`,
          String.raw`Per token: $2600/1300=2.0$ nats, so $\mathrm{PPL}_{\text{token}}=e^{2}\approx7.39$.`,
          String.raw`Per word: $2600/1000=2.6$ nats, so $\mathrm{PPL}_{\text{word}}=e^{2.6}\approx13.46$. Equivalently $\mathrm{PPL}_{\text{word}}=\mathrm{PPL}_{\text{token}}^{1.3}=7.39^{1.3}\approx13.46$, where $1.3$ is the tokens per word.`,
          String.raw`The word-level model with perplexity 12 has a total NLL of $1000\ln12=2485$ nats, below the subword model's 2600 nats. So the word-level model assigns higher probability to the text and is better, even though 12 is larger than the headline 7.39.`,
          String.raw`In bits per word: $2600/1000/\ln2=3.751$ for the subword model versus $\log_2 12=3.585$ for the word model, an easily compared pair.`,
          "Rule: only compare perplexities with the same tokenization, or convert to a common unit (per word, per character, per byte). A tokenizer that produces more and easier tokens lowers perplexity without changing the model's quality, so tokens-per-word must be reported."
        ],
        result: "The subword model has per-token perplexity $7.39$ but per-word perplexity $13.46$, so it is worse than the word-level model's $12$ on a like-for-like basis (total NLL $2600$ versus $2485$ nats)."
      },
      {
        tag: "Real world · training pipelines",
        title: "A padding-mask bug that makes perplexity look twice as good",
        problem: "A batch has 4 sequences with real lengths $8,6,4,2$, padded to length 8, so 32 positions in total. The model's loss is 2 nats on every real token, but it learned to predict the pad token easily, with loss 0.01 nats at each of the 12 pad positions. Compute the perplexity if the loss is averaged over all 32 positions, and the correct perplexity with a mask.",
        steps: [
          "Count the real tokens: $8+6+4+2=20$. The pad positions number $32-20=12$.",
          String.raw`Without masking, the total loss is $20(2)+12(0.01)=40.12$ nats, averaged over 32 positions: $40.12/32=1.2538$ nats, so $\mathrm{PPL}=e^{1.2538}\approx3.50$.`,
          String.raw`With the mask, the total loss counts only real tokens: $40/20=2.0$ nats, so $\mathrm{PPL}=e^{2}\approx7.39$.`,
          String.raw`The unmasked number understates perplexity by $7.39/3.50\approx2.1\times$. The factor depends on the amount of padding: sorting sequences by length into buckets reduces padding, which makes the bug smaller and harder to spot.`,
          "Checks to run: compute loss with reduction summed over tokens and divide by the number of unmasked tokens, assert that a model outputting the uniform distribution over a vocabulary of $V$ gets perplexity exactly $V$ in the evaluation code, and compare the unmasked and masked values when debugging."
        ],
        result: "Unmasked perplexity $3.50$ versus the correct $7.39$. Divide the summed loss by the number of real tokens; a uniform-prediction sanity test (perplexity $=V$) catches this class of bug."
      }
    ],
    takeaway: "Compare perplexities measured with the same tokenization, data, masking and averaging conventions. Splitting the same text into different numbers of tokens changes the meaning of a per-token score.",
    practice: [
      {
        tag: "Real world · compression benchmarks",
        title: "From perplexity to bits per character",
        question: "A language model has perplexity 20 per token, and its tokenizer averages 4.5 characters per token. Compute the bits per token, bits per character, and the compressed size as a fraction of 8-bit raw text if the model drives an arithmetic coder.",
        hint: String.raw`Bits per token $=\log_2\mathrm{PPL}$. Divide by characters per token to get bits per character.`,
        answer: [
          String.raw`Bits per token $=\log_2 20=4.322$.`,
          String.raw`Bits per character $=4.322/4.5\approx0.960$.`,
          String.raw`Compared with 8 bits per raw character, $0.960/8=12\%$ of the original size, a compression ratio of about 8.3 to 1.`,
          "This is an ideal figure: an arithmetic coder approaches the model's cross-entropy to within a tiny overhead, but the number excludes the size of the model and decoder, so published compression benchmarks either include model size or use a fixed-size model. Because this quantity is tokenizer-neutral, it is the right way to compare models with different vocabularies."
        ]
      },
      {
        tag: "Interview · LLM evaluation",
        title: "A single zero-probability token and probability floors",
        question: "A test set of 100 tokens has 99 tokens with probability $0.5$ and one token with probability $10^{-6}$. Compute the perplexity, compare with the perplexity if that token had probability $0.5$, and explain what happens with probability exactly zero. Then compute the effect of flooring the model by mixing in 1% of a uniform distribution over $V=50{,}000$ tokens.",
        hint: String.raw`Perplexity is $\exp$ of the mean negative log-probability. A single token contributes $-\ln p/100$ to the exponent.`,
        answer: [
          String.raw`Average NLL $=(99\ln2+\ln10^{6})/100=(68.62+13.82)/100=0.8244$ nats, so $\mathrm{PPL}=e^{0.8244}\approx2.28$. With all tokens at $0.5$ it would be exactly $2.00$. One bad token raises perplexity by a factor of $1.14$.`,
          "With probability exactly zero, the log-probability is minus infinity and perplexity is infinite, no matter how good the other 99 tokens are. Evaluation therefore requires strictly positive probabilities, which softmax outputs give, but n-gram models need smoothing.",
          String.raw`Floor with $\varepsilon=0.01$: $p'=0.99p+0.01/50{,}000=0.99p+2\times10^{-7}$. Common tokens become $p'=0.4950002$. A token that had zero probability now has $2\times10^{-7}$ and perplexity becomes $2.34$ instead of infinity. The $10^{-6}$ token has $p'\approx1.19\times10^{-6}$ and the perplexity is $2.30$.`,
          String.raw`The cost of the floor on a typical token is $\ln(0.5/0.495)\approx0.01$ nats, about $1\%$ more perplexity ($2.02$ instead of $2.00$ if every token were typical). That is the trade-off: a small certain cost buys protection against catastrophic outliers, which is why evaluation and decoding code commonly applies some smoothing or probability floor.`
        ]
      },
      {
        tag: "Interview · AI research (ensembling)",
        title: "Perplexity of a mixture of language models",
        question: "On a 4-token test set, model 1 assigns probabilities $(0.5,0.1,0.3,0.2)$ to the tokens that actually occurred and model 2 assigns $(0.1,0.5,0.3,0.4)$. Compute each perplexity, the perplexity of the equal mixture, and compare with the geometric mean of the two perplexities. Then give an example in which the mixture is worse than the better model.",
        hint: String.raw`The perplexity is $(\prod p_t)^{-1/T}$. The mixture probability of each token is the average of the two probabilities, and $\ln$ is concave.`,
        answer: [
          String.raw`Model 1: $\prod p=0.5(0.1)(0.3)(0.2)=0.003$, so $\mathrm{PPL}_1=0.003^{-1/4}=4.27$. Model 2: $\prod p=0.1(0.5)(0.3)(0.4)=0.006$, so $\mathrm{PPL}_2=0.006^{-1/4}=3.59$.`,
          String.raw`Mixture: each token gets $(p_1+p_2)/2=0.3$, so $\mathrm{PPL}_{\text{mix}}=1/0.3=3.33$. This is better than both models because they are complementary: each is good on the tokens where the other is poor.`,
          String.raw`Concavity of $\ln$ gives $\ln\tfrac{p_1+p_2}2\ge\tfrac12(\ln p_1+\ln p_2)$ at each token, so the mixture's average NLL is at most the mean of the two NLLs. That means $\mathrm{PPL}_{\text{mix}}\le\sqrt{\mathrm{PPL}_1\mathrm{PPL}_2}=\sqrt{4.27\times3.59}=3.92$ for every test set, which holds here ($3.33\le3.92$).`,
          String.raw`The mixture need not beat the best model: with $p_1=(0.5,0.5)$ and $p_2=(0.1,0.1)$ the mixture gives $0.3$ for both tokens, so $\mathrm{PPL}_{\text{mix}}=3.33$, worse than model 1's $2.00$. Ensembles help when models make different errors, and the mixing weights are chosen by maximizing held-out likelihood.`
        ]
      }
    ]
  },
  "c:jensen-s-inequality": {
    intro: "For a convex curve like a bowl, the value at an average input is no larger than the average of the individual values. For a concave curve, the inequality reverses. This is why averaging before taking a log generally differs from averaging after it.",
    formula: String.raw`f\bigl(\mathbb E[X]\bigr)\le\mathbb E[f(X)]\quad\text{for convex }f`,
    visual: {kind:"plot",x:"input x",y:"function value",series:[{label:"$f(x)=x^2$",points:[[-1,1],[-0.75,0.5625],[-0.5,0.25],[-0.25,0.0625],[0,0],[0.25,0.0625],[0.5,0.25],[0.75,0.5625],[1,1]]},{label:"Line between endpoints",points:[[-1,1],[1,1]]}],caption:"At the mean input 0, the bowl is below the line connecting the two outcomes. The height on the line is the mean output."},
    examples: [
      {
        tag: "Interview · quantitative finance",
        title: "Volatility drag: why the average return overstates growth, and Kelly sizing",
        problem: String.raw`An investment returns $+50\%$ or $-40\%$ each period with equal probability. Compute the average return, the geometric mean growth factor and the expected log growth, and show with Jensen's inequality why they disagree. Then find the Kelly fraction of wealth to stake each period and the maximum expected log growth.`,
        steps: [
          String.raw`The wealth multiplier $W$ is $1.5$ or $0.6$ with equal probability. The average return is $E[W]-1=1.05-1=+5\%$ per period.`,
          String.raw`The typical growth: $\sqrt{1.5\times0.6}=\sqrt{0.9}=0.9487$, i.e. $-5.1\%$ per period. Expected log growth: $E[\ln W]=0.5\ln1.5+0.5\ln0.6=0.5(0.4055-0.5108)=-0.0527$.`,
          String.raw`Jensen: $\ln$ is concave, so $E[\ln W]\le\ln E[W]$. Here $-0.0527\le\ln1.05=0.0488$, a gap of $0.1015$ nats per period, the volatility drag. A rough rule is the gap $\approx\sigma^2/2$ for the variance $\sigma^2=0.2025$, giving $0.101$.`,
          "Over 10 periods a typical path (5 gains and 5 losses) ends at $0.9^5=0.59$ of starting wealth, while the mean wealth is $1.05^{10}=1.63$. The mean is dominated by rare lucky paths, so the average is not what an investor typically experiences.",
          String.raw`Kelly: stake a fraction $f$ each period, so $g(f)=0.5\ln(1+0.5f)+0.5\ln(1-0.4f)$. Setting $g'(f)=\frac{0.25}{1+0.5f}-\frac{0.2}{1-0.4f}=0$ gives $0.25-0.1f=0.2+0.1f$, so $f^*=0.25$.`,
          String.raw`Evaluate: $g(0.25)=0.5\ln1.125+0.5\ln0.9=0.00621$ per period. At $f=0.5$ the growth is $g=0$, at $f=1$ it is $-0.0527$ and at $f=2$ (leverage) it is $-0.458$. Over-betting is catastrophic: past twice Kelly, expected log growth is negative even though every bet has positive expectation.`
        ],
        result: String.raw`Average return $+5\%$ but geometric growth $-5.1\%$ per period. Jensen's gap of about $0.10$ nats is volatility drag. Kelly stakes $25\%$ of wealth and earns $0.0062$ per period, while staking all of it loses $0.0527$.`
      },
      {
        tag: "Real world · variational inference",
        title: "The ELBO is Jensen's inequality applied to the log-likelihood",
        problem: String.raw`A latent variable model has a binary latent $z$ with prior $p(z)=(0.5,0.5)$ and likelihoods $p(x\mid z)=(0.8,0.1)$ for an observed $x$. Compute the exact $\ln p(x)$. Use Jensen's inequality to bound it below with the approximation $q=(0.5,0.5)$ (the evidence lower bound) and measure the gap. What is the gap in terms of the posterior?`,
        steps: [
          String.raw`Evidence: $p(x)=0.5(0.8)+0.5(0.1)=0.45$, so $\ln p(x)=\ln0.45=-0.7985$.`,
          String.raw`Rewrite with $q$: $\ln p(x)=\ln\sum_zq(z)\frac{p(x,z)}{q(z)}=\ln E_q\!\left[\frac{p(x,z)}{q(z)}\right]$. Jensen for the concave $\ln$ gives $\ge E_q\!\left[\ln\frac{p(x,z)}{q(z)}\right]=\mathrm{ELBO}$.`,
          String.raw`For $q=(0.5,0.5)$ the ratios $p(x,z)/q(z)$ are $0.4/0.5=0.8$ and $0.05/0.5=0.1$. So $\mathrm{ELBO}=0.5\ln0.8+0.5\ln0.1=0.5(-0.2231)+0.5(-2.3026)=-1.2629$.`,
          String.raw`The gap is $-0.7985-(-1.2629)=0.4644$ nats. The exact posterior is $p(z\mid x)=(0.4,0.05)/0.45=(0.8889,0.1111)$, and $\mathrm{KL}(q\|p(z\mid x))=0.5\ln\frac{0.5}{0.8889}+0.5\ln\frac{0.5}{0.1111}=0.5(-0.5754)+0.5(1.5041)=0.4644$, which matches.`,
          String.raw`So $\ln p(x)=\mathrm{ELBO}(q)+\mathrm{KL}(q\|p(z\mid x))$. The ratio $p(x,z)/q(z)$ is constant exactly when $q$ equals the posterior, which is the equality case of Jensen. Then the ELBO is $-0.7985$.`,
          "Practice: variational autoencoders maximize the ELBO over $q$ (the encoder) and the model parameters (the decoder). A tighter bound means a better posterior approximation, and the Jensen gap is the price of the simplified $q$.",
          String.raw`Sanity check of the identity: the ELBO plus the KL gap is $-1.2629+0.4644=-0.7985$, which is exactly $\ln p(x)$. Because the KL gap is nonnegative, the ELBO is never above the true log-evidence, so maximizing it over $q$ both tightens the bound and improves the posterior approximation.`
        ],
        result: String.raw`$\ln p(x)=-0.7985$ while the ELBO with a uniform $q$ is $-1.2629$, a gap of $0.4644$ nats that equals $\mathrm{KL}(q\|\text{posterior})$. The bound is tight only when $q$ is the exact posterior $(0.889,0.111)$.`
      }
    ],
    takeaway: "Check the curvature and where the inputs lie. The log is concave on positive values; minus log is convex there.",
    practice: [
      {
        tag: "Real world · performance benchmarking",
        title: "Why speedup ratios should be averaged geometrically",
        question: String.raw`A new compiler is compared with the old one on four benchmarks, with new-over-old time ratios $(2,\,0.5,\,1,\,1.6)$. Compute the arithmetic mean ratio, the mean of the reciprocal ratios (old over new) and the geometric mean ratio. Explain the paradox and the role of Jensen's inequality.`,
        hint: String.raw`The arithmetic mean is at least the geometric mean because $\ln$ is concave. The geometric mean of reciprocals is the reciprocal of the geometric mean.`,
        answer: [
          String.raw`Arithmetic mean of new-over-old: $(2+0.5+1+1.6)/4=1.275$, which says the new compiler is $27.5\%$ slower on average.`,
          String.raw`The reciprocals (old over new) are $(0.5,2,1,0.625)$, with arithmetic mean $1.03125$. This says the old compiler is $3\%$ slower. Both statements cannot be right, so the arithmetic average depends on which program is the baseline.`,
          String.raw`The geometric mean is $(2\cdot0.5\cdot1\cdot1.6)^{1/4}=1.6^{0.25}=1.1247$, and the reciprocal view gives exactly $1/1.1247$. It is invariant to the choice of baseline, and it says the new compiler is about $12\%$ slower.`,
          String.raw`Jensen explains the discrepancy: $\mathrm{AM}\ge\mathrm{GM}$ because $\ln$ is concave ($1.275\ge1.1247$), and in the reciprocal direction $1.03125\ge1/1.1247=0.889$. Each arithmetic mean is inflated by the spread of ratios, which is why benchmark suites such as SPEC report geometric means of ratios.`
        ]
      },
      {
        tag: "Interview · information theory proof",
        title: "KL divergence is nonnegative, by Jensen",
        question: String.raw`Prove $\mathrm{KL}(P\|Q)\ge0$ using Jensen's inequality, and show the equality condition. Then check numerically for $P=(0.5,0.3,0.2)$ and $Q$ uniform on three outcomes.`,
        hint: String.raw`Write $-\mathrm{KL}=\sum p\ln(q/p)$ and apply the concave $\ln$.`,
        answer: [
          String.raw`$-\mathrm{KL}(P\|Q)=\sum_xp(x)\ln\frac{q(x)}{p(x)}=E_P\!\left[\ln\frac{q}{p}\right]\le\ln E_P\!\left[\frac{q}{p}\right]$ by Jensen for the concave logarithm.`,
          String.raw`The right side is $\ln\sum_xp(x)\frac{q(x)}{p(x)}=\ln\sum_xq(x)=\ln1=0$ (summing over points where $p>0$ gives at most 1, which only helps). So $-\mathrm{KL}\le0$, i.e. $\mathrm{KL}\ge0$.`,
          String.raw`Equality holds iff $q/p$ is constant on the support of $P$ (the strict concavity of $\ln$), and normalization then forces $p=q$. This is the same fact that makes cross-entropy minimized at the true distribution, and it is why Gibbs' inequality underlies maximum likelihood.`,
          String.raw`Numerical check: $\mathrm{KL}(P\|Q)=0.5\ln1.5+0.3\ln0.9+0.2\ln0.6=0.2027-0.0316-0.1022=0.0689\ge0$. The Jensen side: $\ln\sum p\cdot\frac{q}{p}=\ln1=0$, and $E_P[\ln(q/p)]=-0.0689\le0$ as claimed.`
        ]
      },
      {
        tag: "Interview · quantitative finance (hard)",
        title: "Siegel's paradox: both currencies are expected to rise",
        question: String.raw`The exchange rate (units of currency B per unit of A) next year is $X=0.8$ or $X=1.25$ with equal probability. Compute $E[X]$, $E[1/X]$ and $E[\ln X]$. Explain why both currencies appear to be expected to appreciate, and what Jensen's inequality says. Then check a lognormal case with $\sigma=0.5$.`,
        hint: String.raw`The function $1/x$ is convex, so $E[1/X]\ge1/E[X]$. Note that $0.8=1/1.25$.`,
        answer: [
          "$E[X]=0.5(0.8)+0.5(1.25)=1.025$. Because $1/X$ takes the values $1.25$ and $0.8$ with equal probability, $E[1/X]=1.025$ too.",
          String.raw`So an A-based investor expects B to rise $2.5\%$, and a B-based investor expects A to rise $2.5\%$. Both cannot be a profit opportunity: $E[\ln X]=0.5(\ln0.8+\ln1.25)=0$, which says the log (geometric) change is zero in both directions.`,
          String.raw`Jensen: $1/x$ is convex, so $E[1/X]\ge1/E[X]=0.9756$, and here the gap is large. The expectation of a nonlinear function is not the function of the expectation, so "expected appreciation" depends on the currency in which it is measured. The log return is symmetric ($\ln(1/X)=-\ln X$) and therefore the neutral measure.`,
          String.raw`Lognormal check: if $\ln X\sim N(0,\sigma^2)$ with $\sigma=0.5$, $E[X]=e^{\sigma^2/2}=e^{0.125}=1.1331$, close to the second-order estimate $1+\sigma^2/2=1.125$. The $+13\%$ is purely a convexity effect with zero median change, and it grows with volatility.`
        ]
      }
    ]
  },
  "c:floating-point-representation": {
    intro: "A binary float stores a sign, a scale, and a fixed number of significant binary digits. Think of scientific notation, but with powers of two. Between representable numbers Python and other numeric systems must round, and the spacing grows for larger magnitudes.",
    formula: String.raw`x=(-1)^s\,m\,2^e\quad\text{for a finite normal binary float}`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Explain exactly why 0.1 + 0.2 is not 0.3 in binary64",
        problem: "An interviewer asks: \"In IEEE binary64, the expression $0.1+0.2=0.3$ evaluates to false. Explain exactly why, by how much the two sides differ, and how you would compare computed prices in a trading system.\"",
        steps: [
          String.raw`The fraction $1/10$ has a factor of 5 in its denominator, so its binary expansion repeats: $0.1=0.0001\,1001\,1001\ldots_2$. A double keeps 53 significant bits, so it stores the nearest dyadic rational. The stored value is $0.1000000000000000055511\ldots$, slightly above 0.1 because the discarded tail rounds up (hex mantissa ends in ...9A).`,
          String.raw`Doubling only changes the exponent, so the stored $0.2$ is exactly twice the stored $0.1$, namely $0.2000000000000000111022\ldots$. The exact sum of the two stored numbers is therefore $0.3000000000000000166533\ldots$.`,
          String.raw`Doubles in $[0.25,0.5)$ are spaced $2^{-2}\cdot2^{-52}=2^{-54}\approx5.55\times10^{-17}$ apart. The two neighbors of the exact sum are $0.29999999999999998890$ (this is what the literal 0.3 is stored as) and $0.30000000000000004441$. The exact sum sits at distance $2.78\times10^{-17}$ from both: it is an exact tie.`,
          String.raw`Round-to-nearest-even breaks the tie toward the neighbor whose last mantissa bit is 0. The literal 0.3 ends in hex 3 (odd) and the upper neighbor ends in hex 4 (even), so the sum rounds up to $0.30000000000000004$. The two sides differ by exactly one unit in the last place, $2^{-54}\approx5.55\times10^{-17}$, a relative gap of about $1.85\times10^{-16}$.`,
          String.raw`Sanity check: a relative gap of $1.85\times10^{-16}$ is about $1.7u$ with $u=2^{-53}\approx1.1\times10^{-16}$, which is what two accumulated roundings should produce. Nothing is broken; the equality test asks a question that floating point does not promise to answer.`
        ],
        result: String.raw`The sum is one ulp above the double nearest 0.3, because both inputs were rounded and the exact sum landed on a rounding tie. Never test floats with ==. Use a relative tolerance such as $|a-b|\le \text{rel}\cdot\max(|a|,|b|)$ plus a small absolute floor near zero, or better, keep prices as integers in ticks so that comparisons and sums are exact.`
      },
      {
        tag: "Real world · service metrics",
        title: "A float32 request counter freezes at 16,777,216",
        problem: "A monitoring service keeps a request counter as a float32 and adds 1 per request. After a traffic spike the dashboard is stuck at 16,777,216 while requests keep arriving. Explain precisely why the counter stops, how long it takes at 1 million requests per second, and what to store instead.",
        steps: [
          "A float32 has 24 significant bits (23 stored plus the implicit leading 1). Every integer up to $2^{24}=16{,}777{,}216$ is exactly representable. In $[2^{24},2^{25})$ the spacing between floats is $2^{24-23}=2$, so only even integers exist there.",
          "Evaluate $16{,}777{,}216+1=16{,}777{,}217$. It is not representable, and sits exactly midway between $16{,}777{,}216$ and $16{,}777{,}218$. Ties go to the neighbor with an even mantissa, which is $16{,}777{,}216$. So the addition returns the old value (confirmed in numpy: float32 16777216 + 1 gives 16777216).",
          "The counter is now a fixed point of the update, so it stays frozen forever. Adding 2 would still work (it gives 16,777,218), which is why the failure looks strange: bulk updates pass, single increments vanish.",
          "At $10^6$ requests per second the counter reaches $2^{24}$ after $16.8$ seconds. Even at 1,000 requests per second it takes about 4.7 hours, long enough to pass every test and fail in production.",
          String.raw`A float64 stays exact for integers up to $2^{53}\approx9.007\times10^{15}$, and an int64 up to $9.22\times10^{18}$. Counters are integers, so use int64; use float64 only if fractional increments are required.`
        ],
        result: "Above $2^{24}$ a float32 cannot represent odd integers, so adding 1 rounds back to the same even value and the counter freezes after about 16.8 seconds at 1 million events per second. Use an int64 counter for exact counts. For float sums of many small terms, use pairwise or compensated summation so that the increment is not smaller than half the local spacing."
      }
    ],
    takeaway: "Use a tolerance for expected rounding and consider integer units or decimal arithmetic when decimal quantities must be exact. Do not assume that all decimal fractions have the same representation error.",
    practice: [
      {
        tag: "Real world · time series",
        title: "How coarse is a float32 Unix timestamp?",
        question: String.raw`A feature pipeline stores event times as Unix seconds (about $1.7\times10^{9}$) in float32 for a sequence model. What is the smallest time difference it can resolve at that magnitude, what happens to events 60 seconds apart, and how would you store time instead?`,
        hint: String.raw`Find the binade containing $1.7\times10^9$, then spacing is $2^{e-23}$ for float32.`,
        answer: [
          String.raw`$2^{30}\approx1.07\times10^{9}<1.7\times10^{9}<2^{31}\approx2.15\times10^{9}$, so the exponent is 30 and the spacing is $2^{30-23}=128$ seconds (numpy confirms spacing 128.0).`,
          "Two events 60 seconds apart can round to the same stored value, since every stored time is a multiple of 128 seconds. Gaps and orderings inside a 2-minute window are destroyed, and inter-arrival features become 0 or 128.",
          String.raw`float64 has spacing $2^{30-52}\approx2.4\times10^{-7}$ seconds at this magnitude, which is fine for most uses. The safest storage is an integer: int64 nanoseconds ($1.7\times10^{18}<9.22\times10^{18}$) is exact.`,
          String.raw`If float32 is required for the model, subtract a reference time first. Seconds since the start of a 24-hour window are below $10^5$, where the spacing is $2^{16-23}\approx0.0078$ seconds. The trap is casting first and subtracting later: the information is already gone.`
        ]
      },
      {
        tag: "Real world · billing",
        title: "Sum ten million dime charges",
        question: "A billing job adds 0.10 for each of $10^7$ requests, expecting exactly 1,000,000.00. A float64 loop gives 999,999.99984, while numpy's pairwise sum gives exactly 1,000,000.0. Explain both results, bound the loop error, and say what the job should use.",
        hint: String.raw`Each addition has relative error at most $u=2^{-53}$. Bound the total by $n\,u$ times the largest partial sum.`,
        answer: [
          String.raw`The double nearest 0.1 is not 0.1 (it is about $5.55\times10^{-18}$ too large), and each of the $10^7$ additions rounds the running sum again. The loop's final error was $-1.6\times10^{-4}$.`,
          String.raw`Worst-case bound for naive summation: $|\text{error}|\le n\,u\,S\approx10^{7}\times1.1\times10^{-16}\times10^{6}\approx1.1\times10^{-3}$. The observed $1.6\times10^{-4}$ is inside the bound; random rounding errors would grow like $\sqrt n$, but adding a constant increment to a running sum on a fixed grid rounds the same way every time within a binade, so the errors are systematic and accumulate nearly linearly.`,
          String.raw`Pairwise summation adds partial sums of similar size, so the error bound drops to $O(\log n)\,u\,S$. Getting exactly 1,000,000.0 is a favorable accident of rounding, not a guarantee.`,
          String.raw`For money, count integer cents: $10\times10^{7}=100{,}000{,}000$ cents is exact. If fractions of a cent are billed, use int64 micro-units or a decimal type with a stated rounding rule. Rounding the float total to 2 decimals hides the error without removing it.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Why two identical GPU training runs disagree in the last bits",
        question: "Show with a concrete example that floating-point addition is not associative. Then explain why summing the same gradients on a GPU can give different bits on different runs, and whether that should worry you.",
        hint: "Use $a=10^{16}$ and two additions of 1. Spacing at $10^{16}$ in binary64 is 2.",
        answer: [
          "Take $a=10^{16}$. Spacing in $[2^{53},2^{54})$ is 2, so $a+1$ is a tie and rounds to even, giving $a$. Left to right: $((a+1)+1)-a=(a+1)-a=0$. Grouping the small terms first: $(a+(1+1))-a=(a+2)-a=2$. The same three numbers give 0 or 2 depending on order.",
          "A parallel reduction (many threads or atomic adds) combines partial sums in an order set by scheduling. Different orders round differently, so the result differs by a few ulps from run to run. Float32 ulps are about $10^{-7}$ relative.",
          "A few ulps of difference is not a bug. Training is chaotic enough that tiny differences grow, so two runs with the same seed diverge in loss curves after enough steps even though both are valid. Compare runs by statistics over seeds, not bitwise.",
          "When exact reproducibility matters (debugging, regression tests), fix the reduction order: deterministic kernels, a fixed tree reduction, or single-threaded reference sums. The price is speed, and determinism applies only to the same hardware and library version."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "How many float32 numbers lie in [0, 1]?",
        question: "Count the float32 values in $[0,1]$ exactly, and say what fraction of all nonnegative finite float32 values that is. Then explain why a uniform random number generator that returns a multiple of $2^{-24}$ does not use this density, and what that means for probabilities such as $1-10^{-9}$.",
        hint: "For nonnegative floats the integer bit pattern increases with the value. Compare the bit patterns of 0.0, 1.0 and the largest finite float.",
        answer: [
          String.raw`The pattern of 1.0 is $\text{0x3F800000}=1{,}065{,}353{,}216$ and 0.0 is 0, so $[0,1]$ holds $1{,}065{,}353{,}217$ floats. Cross-check by binades: 126 normal binades below 1, each with $2^{23}$ values, plus $2^{23}$ subnormals and zero, plus 1.0: $127\cdot2^{23}+1=1{,}065{,}353{,}217$.`,
          String.raw`The largest finite float32 has pattern $\text{0x7F7FFFFF}=2{,}139{,}095{,}039$, so there are $2{,}139{,}095{,}040$ nonnegative finite values. The fraction in $[0,1]$ is $1{,}065{,}353{,}217/2{,}139{,}095{,}040\approx0.498$: almost half of all floats live in $[0,1]$, because exponents $-126$ to $-1$ pack $2^{23}$ values into every binade.`,
          String.raw`A generator that returns $k/2^{24}$ for a random 24-bit integer $k$ produces only $2^{24}\approx1.7\times10^{7}$ distinct values, about 1.6% of the available floats in $[0,1]$. It can never return a nonzero value below $2^{-24}\approx6\times10^{-8}$, so tail events of probability below that are simply unreachable by inverse-transform sampling.`,
          String.raw`The density is also asymmetric: just below 1 the spacing is $2^{-24}\approx5.96\times10^{-8}$, so $1-10^{-9}$ is not representable and rounds to 1.0. Probabilities close to 1 must be carried as logits or as complements $1-p$, and $\log(1-p)$ should come from a stable expression (log1p, softplus), not from subtracting a stored $p$ from 1.`
        ]
      }
    ]
  },
  "c:machine-epsilon-overflow-and-underflow": {
    intro: "A float has limits on both precision and magnitude. Machine epsilon is often the gap from one to the next representable float above it. Overflow is an out-of-range large result. Very small results can first become subnormal, with reduced precision, and eventually round to zero.",
    formula: String.raw`\varepsilon_{\mathrm{binary64}}=2^{-52},\qquad \text{smallest positive normal}=2^{-1022}`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Why Adam with eps = 1e-8 produces NaN in pure float16",
        problem: String.raw`A teammate trains in pure float16, including optimizer state. The Adam update is $\Delta=-\eta\,\hat m/(\sqrt{\hat v}+\varepsilon)$ with $\varepsilon=10^{-8}$. The loss becomes NaN on some steps. Using the format's limits, explain the failure and give two fixes.`,
        steps: [
          String.raw`Collect the float16 constants: machine epsilon $2^{-10}\approx9.77\times10^{-4}$, smallest normal $2^{-14}\approx6.10\times10^{-5}$, smallest subnormal $2^{-24}\approx5.96\times10^{-8}$, and maximum $65504$.`,
          String.raw`Round-to-nearest sends anything below half the smallest subnormal, $2.98\times10^{-8}$, to zero. So $\varepsilon=10^{-8}$ is stored as exactly 0 (numpy: float16(1e-8) is 0.0). The safety term does nothing.`,
          String.raw`The second moment $v\approx g^2$ underflows much sooner than $g$ does: $g^2<2.98\times10^{-8}$ for every $|g|<1.7\times10^{-4}$. A large share of gradient entries in a big network are that small, so $v$ flushes to 0 for them.`,
          String.raw`With $v=0$ and $\varepsilon=0$ the denominator is 0. If $\hat m\neq0$ the update is $\pm\infty$; if $\hat m=0$ it is $0/0=\text{NaN}$. One NaN parameter then poisons the next forward pass.`,
          String.raw`Fix 1: keep optimizer state and master weights in float32 (the standard mixed-precision recipe). Fix 2: if the state must stay in half precision, use $\varepsilon\approx10^{-4}$ to $10^{-3}$ so that it survives in float16, or use bfloat16, whose smallest normal is $1.18\times10^{-38}$ and where $10^{-8}$ is stored as about $1.001\times10^{-8}$.`
        ],
        result: String.raw`In float16, $\varepsilon=10^{-8}$ rounds to 0 and small $v$ entries underflow, so the update divides by zero. The cure is not a bigger learning rate: keep $m$, $v$ and weights in float32, or choose an $\varepsilon$ that is representable in the storage format. Always check that every constant in a formula is representable in the dtype used.`
      },
      {
        tag: "Real world · LLM evaluation",
        title: "Scoring a 500-token answer without underflow",
        problem: "An evaluation harness ranks candidate answers by the product of per-token probabilities. One 500-token answer has an average token probability of 0.3. A float32 version returns 0 for it, and a longer 1,000-token answer is also 0 in float64. How should the likelihood be computed and compared?",
        steps: [
          String.raw`The true product is $0.3^{500}=10^{500\log_{10}0.3}=10^{-261.44}\approx3.6\times10^{-262}$. float32 stops at about $1.4\times10^{-45}$ (smallest subnormal), so the product underflows to 0. float64 reaches $2.2\times10^{-308}$ normal, so this one survives.`,
          String.raw`For 1,000 tokens the true value is $10^{-522.9}$, below float64's smallest subnormal $4.9\times10^{-324}$, so even float64 returns 0. Repeated multiplication by 0.1 in float32 reaches exactly 0 after 46 factors, which is only a few dozen tokens.`,
          String.raw`Work with the log-likelihood. $\log\prod_t p_t=\sum_t\log p_t=500\ln0.3\approx-601.99$ nats. This is a modest number, and summing 500 numbers of size about 1.2 adds negligible rounding error.`,
          String.raw`Compare two answers by their log-likelihoods directly: if answer A has $-601.99$ and answer B has $-598.40$, B is $e^{3.59}\approx36$ times more likely, and no exponential is ever formed. Exponentiate only differences, not totals.`,
          "Length effects: the mean log-probability $-1.204$ per token equals a perplexity of $e^{1.204}=3.33=1/0.3$. Report perplexity or per-token log-probability when answers have different lengths."
        ],
        result: "Store and compare sequence scores as sums of log-probabilities (about $-602$ nats here) and exponentiate only differences. Multiplying probabilities underflows float32 after a few dozen tokens and float64 after a few hundred. The same rule applies to HMM, CRF and Bayesian likelihoods of any real length."
      }
    ],
    takeaway: "Epsilon is not the smallest positive value, and it is not a universal tolerance. Use scale-aware comparisons and avoid intermediate results outside the dtype's range.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Epsilon versus unit roundoff",
        question: "In IEEE binary64 with round-to-nearest-even, which of $1+2^{-52}$, $1+2^{-53}$ and $1+2^{-53}(1+2^{-52})$ differ from 1? State the relation between machine epsilon and the unit roundoff $u$, and give $u$ for float16, bfloat16, float32 and float64.",
        hint: "Machine epsilon is the gap from 1 to the next float. Is $1+2^{-53}$ a tie between two neighbors?",
        answer: [
          String.raw`The next float above 1 is $1+2^{-52}$ (epsilon is the spacing, $2^{-52}\approx2.22\times10^{-16}$). So $1+2^{-52}$ is representable and differs from 1.`,
          "$1+2^{-53}$ sits exactly halfway between 1 and $1+2^{-52}$. A tie goes to the neighbor with an even last mantissa bit, which is 1. It evaluates to 1 (confirmed in Python). Adding anything strictly above the tie, such as $2^{-53}(1+2^{-52})$, rounds up and changes the result.",
          String.raw`So the largest relative rounding error is $u=\varepsilon/2=2^{-53}$: $\text{fl}(x)=x(1+\delta)$ with $|\delta|\le u$. Values: float16 $u=2^{-11}\approx4.88\times10^{-4}$, bfloat16 $2^{-8}\approx3.91\times10^{-3}$, float32 $2^{-24}\approx5.96\times10^{-8}$, float64 $2^{-53}\approx1.11\times10^{-16}$.`,
          String.raw`The trap is quoting "$1+x=1$ for $x<\varepsilon$": adding exactly $\varepsilon/2$ gives 1 only because of the tie rule, and adding values just above $\varepsilon/2$ already changes the sum.`
        ]
      },
      {
        tag: "Real world · data pipelines",
        title: "A float32 sum of ten million small values is off by 9 percent",
        question: "A pipeline computes the total of $10^7$ values of 0.1 in float32 with a sequential loop and gets about 1,087,937 instead of 1,000,000. numpy's built-in float32 sum returns about 1,000,000.1. Explain the gap and give the fix.",
        hint: "When the running sum is near $10^6$, what is the spacing of float32? Compare it with the increment 0.1.",
        answer: [
          "Near $10^6$ (between $2^{19}$ and $2^{20}$) float32 spacing is $2^{19-23}=0.0625$; above $2^{20}$ it is 0.125. The increment 0.1 is only 1.6 spacings (or 0.8 spacings) wide, so each addition rounds the increment to a multiple of the spacing.",
          "With spacing 0.0625, the sum $S+0.1$ is $1.6$ grid steps up and rounds to 2 steps, so 0.125 is added instead of 0.1 (25 percent too much). For a constant increment this rounding repeats identically, so the error is systematic, not random, and the running sum overshoots. The loop ended at 1,087,937, an 8.8 percent error.",
          String.raw`The naive worst-case bound $n\,u\,S\approx10^{7}\times6\times10^{-8}\times10^{6}=6\times10^{5}$ is pessimistic here, but the observed error shows it is not vacuous.`,
          String.raw`numpy's reduction is pairwise: it sums blocks of similar size, so rounding error grows like $O(\log n)\,u$ and the answer is accurate to about $10^{-7}$ relative. Other fixes: accumulate in float64 (GPU libraries accumulate half and float32 reductions in higher precision internally), or use Kahan compensated summation.`
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "A norm that overflows and underflows",
        question: String.raw`Compute $\|x\|_2$ for $x=(3\times10^{200},\,4\times10^{200})$ in float64. What does the textbook $\sqrt{x_1^2+x_2^2}$ return, and how do you fix it? What happens for $x=(3\times10^{-200},4\times10^{-200})$, and for float32 with entries near $10^{20}$?`,
        hint: "Factor out the largest magnitude before squaring.",
        answer: [
          String.raw`The squares are $9\times10^{400}$ and $1.6\times10^{401}$, above the float64 maximum $1.8\times10^{308}$, so both overflow to infinity and the norm is infinity although the true norm is $5\times10^{200}$.`,
          String.raw`Scale by $s=\max_i|x_i|=4\times10^{200}$: $\|x\|=s\sqrt{(x_1/s)^2+(x_2/s)^2}=4\times10^{200}\sqrt{0.5625+1}=4\times10^{200}\times1.25=5\times10^{200}$. All squared terms are in $[0,1]$. Library routines such as hypot or a BLAS norm with scaling do this.`,
          String.raw`The small input fails the opposite way: $(3\times10^{-200})^2=9\times10^{-400}$ underflows to 0, so the naive norm is 0, while the true value is $5\times10^{-200}$. The scaled formula fixes both ends.`,
          String.raw`float32 overflows at $3.4\times10^{38}$, so entries near $10^{20}$ already overflow when squared ($10^{40}$). This is a real risk for unnormalized embeddings in float16 or float32. Compute norms with scaling, or in a wider type, before dividing by them.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Gradual underflow guarantees x != y implies x - y != 0",
        question: String.raw`Prove that in IEEE binary64 with subnormals, $x\neq y$ implies $\text{fl}(x-y)\neq0$. Then show an example where the guarantee fails if subnormals are flushed to zero, and say why this matters for code like $1/(x-y)$.`,
        hint: "Every binary64 number is an integer multiple of the smallest subnormal $q=2^{-1074}$.",
        answer: [
          String.raw`All finite doubles, normal or subnormal, are integer multiples of $q=2^{-1074}$. So $x-y$ is also an integer multiple of $q$, and if $x\neq y$ then $|x-y|\ge q$.`,
          String.raw`If $|x-y|<2^{-1022}$ (the smallest normal), it is an integer multiple of $q$ below the normal range, and every such multiple is representable as a subnormal, so the subtraction is exact and nonzero. If $|x-y|\ge2^{-1022}$, rounding is monotone and cannot map a value that large to 0. In both cases the result is nonzero.`,
          String.raw`Under flush-to-zero (FTZ), results below $2^{-1022}$ become 0. Take $x=1.5\times2^{-1022}$ and $y=2^{-1022}$. They are different, but $x-y=2^{-1023}$ is subnormal, so FTZ returns 0 (with subnormals enabled, numpy gives $1.11\times10^{-308}$).`,
          String.raw`The pattern "if x != y then z = 1/(x-y)" is then a divide by zero. FTZ is common on GPUs and in fast-math builds (for example CUDA's -ftz option, or -ffast-math on CPUs), and it applies to float32 at $1.18\times10^{-38}$. Use an explicit epsilon, or compare differences against a threshold, instead of relying on the guarantee.`
        ]
      }
    ]
  },
  "c:bfloat16-float16-and-8-bit-formats": {
    intro: "Low-precision formats use fewer bits, often saving memory and bandwidth. Float16 uses five exponent bits and ten stored fraction bits; bfloat16 uses eight exponent bits and seven fraction bits. More exponent bits give more range, while more fraction bits give finer spacing within a range.",
    formula: String.raw`\begin{array}{c|ccc}\text{Format}&\text{Sign}&\text{Exponent}&\text{Fraction}\\\mathrm{FP16}&1&5&10\\\mathrm{BF16}&1&8&7\\\mathrm{E4M3}&1&4&3\\\mathrm{E5M2}&1&5&2\end{array}`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Why float16 training needs loss scaling and bfloat16 does not",
        problem: "In mixed-precision training, many activation gradients are near $10^{-8}$. Explain why they vanish in float16, how scaling the loss by $2^{15}$ rescues them, what limits the scale, and why bfloat16 needs no scaling. Use the actual format limits.",
        steps: [
          String.raw`float16 has 5 exponent bits and 10 fraction bits: maximum $65504$, smallest normal $2^{-14}\approx6.10\times10^{-5}$, smallest subnormal $2^{-24}\approx5.96\times10^{-8}$. A value of $10^{-8}$ is below half the smallest subnormal ($2.98\times10^{-8}$), so it rounds to 0 and that gradient entry is lost.`,
          String.raw`Backpropagation is linear in the loss: multiplying the loss by $S$ multiplies every gradient by $S$. With $S=2^{15}=32768$, a gradient of $10^{-8}$ becomes $3.28\times10^{-4}$, which is a normal float16 number (above $6.1\times10^{-5}$) and keeps about 3 significant digits. Because $S$ is a power of two, scaling and unscaling add no rounding error.`,
          String.raw`The ceiling comes from the other end: scaled gradients must stay below 65504. With $S=2^{15}$ the largest unscaled gradient allowed is $65504/32768\approx2.0$. If any scaled gradient overflows to infinity or NaN, the step is skipped and $S$ is halved; dynamic scalers also try doubling $S$ after a run of clean steps.`,
          String.raw`The unscale step $g=g_{\text{scaled}}/S$ must happen in float32, before gradient clipping and before the optimizer, otherwise clipping thresholds are wrong by a factor of $S$.`,
          String.raw`bfloat16 uses 8 exponent bits like float32: maximum $3.39\times10^{38}$, smallest normal $1.18\times10^{-38}$. A value of $10^{-8}$ is stored as $1.0012\times10^{-8}$ (relative error $1.2\times10^{-3}\le2^{-8}$), so no scaling is needed. The price is only 7 fraction bits: epsilon $2^{-7}=0.0078$, versus $2^{-10}=0.00098$ in float16.`
        ],
        result: "float16 trades range for precision, so small gradients underflow and a power-of-two loss scale (with overflow detection) is needed. bfloat16 keeps float32's range at about 2 to 3 significant digits, which is why most large-model training now uses bfloat16 with float32 master weights and no loss scaling."
      },
      {
        tag: "Real world · LLM inference",
        title: "Scaling a weight tensor into FP8 E4M3: where the error goes",
        problem: "A weight tensor has most values near 0.05 but one outlier of 3200. You quantize it to FP8 E4M3 (maximum 448) with a single per-tensor scale. What is the scale, and what relative error do the typical weights see? How does block-wise scaling change that?",
        steps: [
          "E4M3 has 1 sign bit, 4 exponent bits (bias 7) and 3 fraction bits. Maximum normal value 448, smallest normal $2^{-6}=0.0156$, smallest subnormal $2^{-9}=0.00195$. Per-tensor scaling maps the largest magnitude to 448: $s=448/3200=0.14$.",
          "The outlier maps to 448 and is exact. A typical weight $0.05$ maps to $0.007$, below the smallest normal, so it lives on the subnormal grid with step $0.00195$. $0.007/0.00195=3.58$ rounds to 4, giving $0.00781$, which dequantizes to $0.0558$: an 11.6 percent error.",
          String.raw`For comparison, a weight of 1.0 maps to 0.14. In $[0.125,0.25)$ the spacing is $0.125\times2^{-3}=0.0156$, so it rounds to $0.140625$ and dequantizes to $1.0045$: 0.45 percent error. The 10.0 weight (maps to 1.4, rounds to 1.375) returns 9.82, an error of 1.8 percent. Relative accuracy is best for values near the top of the range and falls off in the subnormal zone.`,
          String.raw`Block scaling uses one scale per small block (for example 32 or 128 values). If a block has maximum 0.2, the scale is $448/0.2=2240$ and 0.05 maps to $112=1.75\times2^{6}$, exactly representable. A single outlier then only damages its own block.`,
          "Sanity check on the worst case: for normal numbers E4M3 has relative rounding error at most $2^{-4}=6.25$ percent (3 fraction bits), so anything much worse than that means values fell into the subnormal range or were clipped."
        ],
        result: "A per-tensor scale of 0.14 preserves the outlier but pushes typical weights into E4M3's subnormal zone, with errors up to 11.6 percent versus under 2 percent for large values. Per-channel or per-block scales (plus clipping outliers or handling them separately) are how FP8 and 4-bit inference keep the quantization error of ordinary weights small."
      }
    ],
    takeaway: "Not every 8-bit representation is the same. FP8 format variants reserve special encodings differently, and int8 quantization uses a separate scale rather than per-value exponent bits.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the maxima and spacing of float16 and bfloat16",
        question: "From the bit layouts (float16: 1+5+10, bfloat16: 1+8+7), derive each format's largest finite value and epsilon. Then say what happens to 100,000 when it is stored in each format.",
        hint: "The largest finite exponent field is all ones minus one. The significand is then $2-2^{-f}$ for $f$ fraction bits.",
        answer: [
          String.raw`float16: bias 15, largest finite exponent field 30, so $e=15$. Significand $2-2^{-10}$. Maximum $=2^{15}(2-2^{-10})=65504$. Epsilon $2^{-10}\approx9.77\times10^{-4}$.`,
          String.raw`bfloat16: bias 127, largest finite field 254, so $e=127$. Significand $2-2^{-7}$. Maximum $=2^{127}(2-2^{-7})\approx3.39\times10^{38}$, essentially float32's range. Epsilon $2^{-7}=7.81\times10^{-3}$.`,
          String.raw`100,000 exceeds 65504, so float16 overflows to infinity. In bfloat16, $100000\in[2^{16},2^{17})$ with spacing $2^{16-7}=512$. $100000/512=195.3$ rounds to 195, giving $99{,}840$ (error 0.16 percent).`,
          "Range and precision are independent knobs: the exponent bits set the range, the fraction bits set the relative spacing. Choosing a format means choosing which failure you can tolerate."
        ]
      },
      {
        tag: "Real world · LLM fine-tuning",
        title: "Small updates vanish in low-precision weights",
        question: "A weight equals 1.0 and receives an update of $+10^{-4}$ at each of 1,000 steps (a typical learning rate times a normalized gradient). What is the final weight if the weight is stored in float32, bfloat16, and float16? What does this imply for how weights are stored during training?",
        hint: "An update is lost when it is smaller than half the spacing at the weight's magnitude.",
        answer: [
          String.raw`float32: spacing above 1 is $2^{-23}\approx1.2\times10^{-7}$, far below $10^{-4}$. The result is $1.10002$ (simulation: 1.1000166, the small deviation is accumulated rounding), matching the exact 1.1.`,
          "bfloat16: spacing above 1 is $2^{-7}=0.0078$, half of it is $0.0039$. Each $10^{-4}$ update rounds back to 1.0, so after 1,000 steps the weight is still exactly 1.0, with total expected motion of 0.1 lost entirely.",
          String.raw`float16: spacing $2^{-10}=9.77\times10^{-4}$, half is $4.9\times10^{-4}>10^{-4}$. The weight also stays at 1.0 (confirmed in simulation).`,
          String.raw`General rule: an update $\Delta$ is lost when $|\Delta|<u|w|$, with $u=2^{-11}$ for float16 and $2^{-8}$ for bfloat16. Therefore training keeps fp32 master weights, applies the update there, and casts down for forward and backward. Pure low-precision weights need stochastic rounding or Kahan-style compensation.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Why does an fp16 dot product of 4096 ones return 2048?",
        question: "A kernel sums 4096 products that are each exactly 1.0, accumulating in float16. What does it return? What would bfloat16 return, and what accumulation precision fixes it? Why is the all-positive case the dangerous one?",
        hint: "Find the first partial sum $S$ at which $S+1$ is not representable.",
        answer: [
          "float16 has 11 significant bits. In $[2^{11},2^{12})=[2048,4096)$ the spacing is 2. At $S=2048$, the next sum $2049$ is a tie between 2048 and 2050 and rounds to the even mantissa, 2048. The sum stalls at 2048 and returns 2048 instead of 4096 (a 50 percent error; confirmed by simulation).",
          "bfloat16 has 8 significant bits, so spacing reaches 2 at $2^8=256$ and the same tie sends 257 back to 256. It returns 256.",
          "Accumulating in float32 stays exact for integers up to $2^{24}=16.7$ million, so the result 4096 is exact. This is why tensor cores multiply in half precision but accumulate in float32.",
          "Positive terms of similar size are the worst case, because the partial sum grows steadily while each term is fixed. Softmax denominators, attention sums over long contexts and mean pooling over many positions look like this. Random-sign terms partially cancel and stay in a small range, so they hide the problem in tests."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "E4M3 versus E5M2: which 8-bit format for which tensor?",
        question: "Both FP8 formats use 8 bits. Compute the dynamic range (largest over smallest positive subnormal) and the worst-case relative rounding error of E4M3 (max 448) and E5M2 (max 57344). Which tensors would you store in each, and what breaks if gradients are put in E4M3 without extra care?",
        hint: "Smallest subnormal is $2^{-9}$ for E4M3 and $2^{-16}$ for E5M2. Relative rounding error is $2^{-(m+1)}$ for $m$ fraction bits.",
        answer: [
          String.raw`E4M3: $448/2^{-9}=229{,}376\approx2^{17.8}$, about 5.4 decades. Worst-case relative rounding error $2^{-4}=6.25$ percent (3 fraction bits).`,
          String.raw`E5M2: $57344/2^{-16}\approx3.76\times10^{9}\approx2^{31.8}$, about 9.6 decades. Worst-case relative error $2^{-3}=12.5$ percent (2 fraction bits).`,
          "Weights and activations have a modest dynamic range after per-tensor or per-block scaling and need precision, so E4M3 is the usual choice. Gradients span many orders of magnitude and tolerate noise, so E5M2 is preferred for them. Both formats are paired with a scale factor chosen from recent amax statistics (the hybrid recipe in the FP8 training literature).",
          "Gradients in E4M3: a gradient tensor spanning $10^{-7}$ to $10^{-1}$ covers 6 decades, but E4M3 covers only 5.4. Whatever scale you pick, either the smallest entries are flushed to zero or the largest saturate at 448, and surviving values carry up to 6.25 percent noise. Scaling can slide the window but cannot widen it."
        ]
      }
    ]
  },
  "c:the-log-sum-exp-trick": {
    intro: "Log-sum-exp combines values already in log space. Directly exponentiating a large input can overflow even when the final log should be perfectly manageable. Subtract the largest input before exponentiating, then add it back after taking the log.",
    formula: String.raw`\ln\sum_i e^{x_i}=m+\ln\sum_i e^{x_i-m},\qquad m=\max_i x_i`,
    visual: {kind:"flow",steps:["Find the largest input $m$","Exponentiate only shifted values","Take log of sum; add back $m$"],caption:"Every shifted exponent is nonpositive, and at least one exponential equals one when the maximum is finite."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the stable log-sum-exp, bound it, and evaluate it at -1000",
        problem: String.raw`Interviewer: "Compute $\ln(e^{-1000}+e^{-1001}+e^{-1002})$ in float64. The naive formula returns $-\infty$. Derive a stable formula, prove that it is exact, bound the answer between simple expressions in $\max_i x_i$, and give the gradient with respect to the inputs."`,
        steps: [
          String.raw`Why naive fails: $e^{-1000}\approx10^{-434}$ is below the float64 minimum $4.9\times10^{-324}$, so all three exponentials are 0. The sum is 0 and $\ln0=-\infty$, even though the answer is a perfectly ordinary number near $-1000$.`,
          String.raw`For any constant $m$, $e^{x_i}=e^{m}e^{x_i-m}$, so $\ln\sum_i e^{x_i}=m+\ln\sum_i e^{x_i-m}$. The identity is exact, because we only factored out $e^{m}$ and took its log.`,
          String.raw`Choose $m=\max_i x_i$. Then every exponent $x_i-m\le0$, so every term lies in $(0,1]$, the largest term is exactly 1, and the sum lies in $[1,n]$. It cannot overflow, and it cannot underflow to 0, so the final log is well conditioned.`,
          String.raw`The same argument gives the bounds $m\le\text{LSE}(x)\le m+\ln n$, because the shifted sum is between 1 and $n$. This is why LSE is called a smooth maximum, and the gap to the true max is at most $\ln n$.`,
          String.raw`Evaluate with $m=-1000$: terms $1$, $e^{-1}=0.3679$, $e^{-2}=0.1353$, sum $=1.5032$, $\ln1.5032=0.4076$, so $\text{LSE}=-1000+0.4076=-999.5924$. Check against the bounds: $-1000\le-999.59\le-1000+\ln3=-998.90$. Good.`,
          String.raw`Gradient: $\partial\,\text{LSE}/\partial x_i=e^{x_i}/\sum_j e^{x_j}=\text{softmax}(x)_i$. Here $(1,0.3679,0.1353)/1.5032=(0.665,\,0.245,\,0.090)$, which sums to 1 as it must.`
        ],
        result: String.raw`$\text{LSE}=m+\ln\sum_i e^{x_i-m}$ with $m=\max_ix_i$ is exact and safe, and gives $-999.5924$ for the example. It satisfies $m\le\text{LSE}\le m+\ln n$ and its gradient is the softmax. Every log-probability normalizer, mixture likelihood and attention softmax should be computed this way.`
      },
      {
        tag: "Real world · speech recognition",
        title: "One step of the HMM forward algorithm in log space",
        problem: String.raw`A two-state HMM decoder has log forward scores $\log\alpha_t=(-800,\,-801.5)$ at frame $t$. The log transition matrix is $\log A=\begin{pmatrix}-0.2&-1.7\\-1.2&-0.4\end{pmatrix}$ and the log emission scores for the next frame are $(-3.0,\,-2.0)$. Compute $\log\alpha_{t+1}$ and the log-likelihood so far. Why can't the probabilities be multiplied directly?`,
        steps: [
          String.raw`The recursion is $\log\alpha_{t+1}(j)=\log b_j+\text{LSE}_i\big(\log\alpha_t(i)+\log A_{ij}\big)$: the sum over predecessors becomes a log-sum-exp of sums of logs.`,
          String.raw`State 0: the two terms are $-800-0.2=-800.2$ and $-801.5-1.2=-802.7$. With $m=-800.2$: $\ln(1+e^{-2.5})=\ln1.0821=0.0789$, so the LSE is $-800.1211$. Adding the emission gives $\log\alpha_{t+1}(0)=-803.1211$.`,
          String.raw`State 1: the terms are $-800-1.7=-801.7$ and $-801.5-0.4=-801.9$. With $m=-801.7$: $\ln(1+e^{-0.2})=\ln1.8187=0.5981$, giving $-801.1019$. Adding the emission gives $\log\alpha_{t+1}(1)=-803.1019$.`,
          String.raw`Likelihood so far: $\text{LSE}(-803.1211,-803.1019)=-803.1019+\ln(1+e^{-0.0192})=-803.1019+0.6836=-802.4183$. The filtered state posterior is the softmax of the two scores, $(0.495,\,0.505)$.`,
          String.raw`Why not probabilities: $e^{-800}\approx10^{-347}$ is below float64's smallest positive number, so the forward variables are 0, the normalization divides 0 by 0, and decoding returns nothing. A real utterance has hundreds of frames, and the log-score keeps falling by about 3 per frame (to roughly $-3000$ after 1,000 frames), so there is no scaling constant that fixes it globally.`
        ],
        result: String.raw`$\log\alpha_{t+1}=(-803.12,\,-803.10)$ and the running log-likelihood is $-802.42$. Doing the recursion in log space with the max-shift is exact up to rounding and never leaves the range of ordinary floating-point numbers. This is the standard way HMM, CTC and CRF code is written.`
      }
    ],
    takeaway: "If every input is negative infinity, the mathematical result is negative infinity; blindly shifting then subtracts infinity from itself. Use a library implementation or handle that case explicitly.",
    practice: [
      {
        tag: "Interview · AI research",
        title: "Temperature and the soft maximum",
        question: String.raw`Show that $\tau\,\text{LSE}(x/\tau)\to\max_i x_i$ as $\tau\to0$ with explicit bounds, and evaluate it for $x=(1,2)$ at $\tau=1$, $0.5$ and $0.1$. What does the gradient look like as $\tau\to0$?`,
        hint: String.raw`Apply $m\le\text{LSE}\le m+\ln n$ to the vector $x/\tau$, then multiply by $\tau$.`,
        answer: [
          String.raw`With $m=\max_ix_i$: $\text{LSE}(x/\tau)\in[m/\tau,\;m/\tau+\ln n]$. Multiply by $\tau>0$: $m\le\tau\,\text{LSE}(x/\tau)\le m+\tau\ln n$. The gap shrinks linearly in $\tau$, so the limit is the maximum.`,
          String.raw`For $x=(1,2)$: $\tau=1$: $2+\ln(1+e^{-1})=2.3133$. $\tau=0.5$: $2+0.5\ln(1+e^{-2})=2.0635$. $\tau=0.1$: $2+0.1\ln(1+e^{-10})=2.0000045$. Each is within $\tau\ln2$ of the max (0.693, 0.347, 0.069), as the bound requires.`,
          String.raw`The gradient is $\text{softmax}(x/\tau)$. At $\tau=0.1$ it is $(4.5\times10^{-5},\,0.99995)$, almost one-hot. As $\tau\to0$ the function approaches a max with a nearly discontinuous gradient, which is the usual smoothness versus accuracy trade-off in soft-argmax and Gumbel-type relaxations.`,
          String.raw`Practical note: for small $\tau$ the quantity $x/\tau$ becomes large, which is exactly the regime where the max-shift is mandatory.`
        ]
      },
      {
        tag: "Real world · clustering and anomaly detection",
        title: "Mixture-model log-likelihood with extremely small densities",
        question: "A Gaussian mixture with weights $(0.5,0.3,0.2)$ assigns a high-dimensional point log-densities $(-1200,-1203,-1210)$ under its three components. Compute the point's log-likelihood and the responsibilities without leaving log space.",
        hint: String.raw`Add $\ln\pi_k$ to each log-density, then apply the max-shifted LSE. Responsibilities are the softmax of those sums.`,
        answer: [
          String.raw`Weighted log terms: $\ln0.5-1200=-1200.693$, $\ln0.3-1203=-1204.204$, $\ln0.2-1210=-1211.609$.`,
          String.raw`Shift by $m=-1200.693$: offsets are $0$, $-3.511$, $-10.916$, with exponentials $1$, $0.02988$, $0.0000182$. Sum $=1.0299$, $\ln1.0299=0.02945$.`,
          String.raw`Log-likelihood $=-1200.693+0.0295=-1200.6637$. Responsibilities $=(1,0.02988,0.0000182)/1.0299=(0.9710,\,0.0290,\,0.0000177)$, which sum to 1.`,
          String.raw`Direct evaluation would compute $e^{-1200}\approx10^{-521}$, below float64's range, and divide 0 by 0. The E-step of EM, outlier scores and cluster assignments all use these responsibilities, so this is not just a cosmetic fix.`,
          "Implementation notes: libraries expose this as logsumexp (or logaddexp for two terms). Keep the component log-densities in log space from the start (Gaussian log-density is a quadratic form, never exponentiated), and in high dimensions expect log-likelihoods of this magnitude, so comparing $-1200.66$ against a threshold is a normal operation."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Online softmax: merge two chunks without seeing the whole row",
        question: String.raw`FlashAttention-style kernels process a row of scores in tiles. Derive how to merge the running statistics $(m,\ell)$ of two chunks, where $m$ is the chunk maximum and $\ell=\sum e^{x-m}$. Verify on chunk 1 $=(2,5)$ and chunk 2 $=(7,1)$.`,
        hint: String.raw`Rewrite each chunk's sum relative to the new common maximum $M=\max(m_1,m_2)$.`,
        answer: [
          String.raw`For chunk $c$, $\sum_{i\in c}e^{x_i-M}=e^{m_c-M}\sum_{i\in c}e^{x_i-m_c}=e^{m_c-M}\ell_c$. Summing the two chunks gives $\ell=e^{m_1-M}\ell_1+e^{m_2-M}\ell_2$ with $M=\max(m_1,m_2)$. The merged statistics are $(M,\ell)$.`,
          String.raw`Chunk 1: $m_1=5$, $\ell_1=e^{-3}+1=1.0498$. Chunk 2: $m_2=7$, $\ell_2=1+e^{-6}=1.0025$.`,
          String.raw`Merge: $M=7$, $\ell=1.0498\,e^{-2}+1.0025=0.1421+1.0025=1.1446$. Then $\text{LSE}=7+\ln1.1446=7.1350$, which equals the LSE of all four numbers computed in one pass (7.1350).`,
          String.raw`The merge is associative and commutative, so tiles can be processed in any grouping. The weighted output $o=\sum e^{x-m}v$ is rescaled by the same factor $e^{m_{\text{old}}-m_{\text{new}}}$ whenever the maximum changes. That is how attention is computed without storing the $n\times n$ score matrix.`
        ]
      },
      {
        tag: "Real world · LLM inference",
        title: "A fully masked attention row turns the batch into NaN",
        question: String.raw`In a left-padded batch, a padding query row has all its keys masked with $-\infty$. A stable softmax subtracts the row maximum first. What does it return, how can that corrupt the rest of the batch, and what is the right fix? What goes wrong with a mask constant of $-10^{9}$ in float16?`,
        hint: String.raw`Evaluate $-\infty-(-\infty)$. Then recall what $0\times\text{NaN}$ is.`,
        answer: [
          String.raw`With every score equal to $-\infty$, the row max is $-\infty$ and $x-m=-\infty-(-\infty)=\text{NaN}$ for every entry (confirmed numerically). The softmax row is NaN.`,
          String.raw`The output of that row is NaN. Padding rows are supposedly ignored, but the NaN values are written into the hidden states, and a later matrix multiply computes $0\times\text{NaN}=\text{NaN}$, so NaN spreads into valid tokens in the next layer.`,
          String.raw`Fixes: (a) replace the shift by $m'=m$ if $m$ is finite else 0, and define the output weights of an all-masked row as 0; (b) use a large finite mask such as the dtype's most negative finite value instead of $-\infty$, giving a uniform, finite softmax for that row.`,
          String.raw`In float16, $-10^{9}$ is not representable (maximum magnitude 65504) and becomes $-\infty$ (numpy returns -inf), so the "finite" mask is secretly $-\infty$ again. Use the dtype's finite minimum, and avoid adding two such masks (for example padding plus causal), since $2\times(-65504)$ overflows to $-\infty$.`
        ]
      }
    ]
  },
  "c:stable-softmax-and-cross-entropy": {
    intro: "Softmax turns a list of scores into a probability distribution. Adding the same constant to every score multiplies numerator and denominator by the same factor, so probabilities do not change. That lets you shift the largest score to zero before exponentiating.",
    formula: String.raw`p_i=\frac{e^{z_i-m}}{\sum_j e^{z_j-m}},\qquad \ell_y=\ln\sum_j e^{z_j-m}-(z_y-m),\quad m=\max_j z_j`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the cross-entropy gradient on logits and compute it stably",
        problem: String.raw`Logits are $z=(2,\,1,\,0.1)$ and the true class is the first one. Compute the softmax, the cross-entropy loss, and the gradient of the loss with respect to the logits. Explain why the gradient is so simple, why it sums to zero, and how the stable implementation avoids ever computing a probability that can overflow or underflow.`,
        steps: [
          String.raw`Exponentials: $e^{2}=7.389$, $e^{1}=2.718$, $e^{0.1}=1.105$, sum $11.2125$. Softmax $p=(0.6590,\,0.2424,\,0.0986)$.`,
          String.raw`Loss for label $y=1$: $\ell=-\ln p_y=\text{LSE}(z)-z_y$, because $-\ln\dfrac{e^{z_y}}{\sum_je^{z_j}}=\ln\sum_je^{z_j}-z_y$. Here $\ln11.2125=2.4170$, so $\ell=2.4170-2=0.4170$ (and $-\ln0.6590=0.4170$ as a check).`,
          String.raw`Gradient: the derivative of $\text{LSE}(z)$ with respect to $z_k$ is $p_k$, and the derivative of $-z_y$ is $-\mathbb 1[k=y]$. Therefore $$\frac{\partial\ell}{\partial z}=p-\text{onehot}(y)=(0.6590-1,\;0.2424,\;0.0986)=(-0.341,\;0.242,\;0.099).$$ The softmax Jacobian and the log combine so cleanly that no matrix is needed.`,
          "Sum check: the entries add to 0. That is forced by shift invariance: adding a constant to every logit leaves the loss unchanged, so the gradient must be orthogonal to the all-ones vector.",
          String.raw`Stable implementation: subtract $m=\max_jz_j=2$ to get $(0,-1,-1.9)$. Use log-softmax $=z-m-\ln\sum_je^{z_j-m}$ and take the entry for the label. No exponent is positive, so nothing overflows. Do not compute the probabilities and then the log: for large gaps a probability underflows to 0 even after shifting.`
        ],
        result: String.raw`Probabilities $(0.659,0.242,0.099)$, loss $0.417$ nats, gradient $p-\text{onehot}=(-0.341,0.242,0.099)$. Frameworks fuse softmax and cross-entropy for this reason: a single log-sum-exp is stable and gives a gradient that is one subtraction.`
      },
      {
        tag: "Real world · LLM training",
        title: "The logits tensor is the largest activation: size it and chunk it",
        problem: "A language model has vocabulary $V=128{,}256$ and trains with a micro-batch of 8 sequences of 4,096 tokens. How large is the logits tensor in float32 and in bfloat16? What cross-entropy loss should you see at step 0 for a uniform prediction, and how do production training stacks avoid holding the full tensor?",
        steps: [
          String.raw`Number of logits $=8\times4096\times128{,}256=4.203\times10^{9}$. In float32 (4 bytes) that is $16.8$ GB ($15.7$ GiB); in bfloat16 it is $8.4$ GB. The backward pass needs a gradient of the same shape, so the cost doubles, and it is often larger than all other activations of a layer put together.`,
          String.raw`Sanity check on the loss: if the model initially outputs a uniform distribution, $p=1/V$ for every token, the loss is $\ln V=\ln128256=11.76$ nats. A well-initialized model should start near this value. Starting far above (say 40) signals that the initial logits are too large, and a step-0 loss well below $\ln V$ is also suspicious (for example label leakage).`,
          "Numerics: compute logits in bf16 on tensor cores but upcast to float32 for the log-sum-exp. A sum over 128,256 positive terms in bf16 would stall (partial sums larger than 256 lose increments), while float32 is exact enough.",
          String.raw`Chunked cross-entropy: process 4,096 tokens at a time. Each chunk's logits are $4096\times128256\times4\text{ B}=2.1$ GB. Compute that chunk's loss and the gradient $p-\text{onehot}$ with respect to the hidden state, then free the chunk. Peak memory falls by the number of chunks (8 here). Because $\partial\ell/\partial z=p-\text{onehot}$ is cheap, the chunk can be recomputed in the backward pass instead of stored.`,
          "Fused kernels do the same inside one GPU kernel: they stream over the vocabulary in tiles with the online max/sum update, so the logits never reach HBM at full size."
        ],
        result: String.raw`The full logits are about 16.8 GB in float32 (8.4 GB in bfloat16), with the same again for gradients, and the starting loss should be near $\ln V\approx11.76$. Chunked or fused cross-entropy with float32 log-sum-exp cuts the peak by the chunk factor with identical results.`
      }
    ],
    takeaway: "Use a logits-based cross-entropy rather than taking a log of already-rounded probabilities. Use the class axis for normalization and define what should happen when a masked row has no valid class.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Temperature scaling and entropy",
        question: String.raw`Logits are $(2,1,0)$. Compute the softmax and its entropy at temperatures $T=1$, $0.5$ and $2$, where probabilities are $\text{softmax}(z/T)$. Which limits do you approach as $T\to0$ and $T\to\infty$, and why is the result unchanged by adding 100 to every logit?`,
        hint: String.raw`Divide the logits by $T$ first. The uniform distribution on 3 outcomes has entropy $\ln3=1.0986$.`,
        answer: [
          String.raw`$T=1$: exponentials $(7.389,2.718,1)$, sum $11.107$, $p=(0.665,0.245,0.090)$, entropy $-\sum p\ln p=0.832$ nats.`,
          String.raw`$T=0.5$: logits $(4,2,0)$, $p=(0.867,0.117,0.0159)$, entropy $0.441$. The distribution sharpens. $T=2$: logits $(1,0.5,0)$, $p=(0.506,0.307,0.186)$, entropy $1.020$, close to the maximum $\ln3=1.0986$.`,
          String.raw`As $T\to0$ the distribution approaches one-hot on the argmax (entropy 0). As $T\to\infty$ it approaches uniform (entropy $\ln3$). Sampling with $T<1$ makes generations more deterministic and $T>1$ more random.`,
          "Adding a constant $c$ to every logit multiplies numerator and denominator by $e^{c/T}$, so it cancels exactly. Only differences between logits matter, which is why subtracting the max is free. Scaling is different: multiplying logits by a constant changes the probabilities."
        ]
      },
      {
        tag: "Real world · classification calibration",
        title: "Label smoothing makes the optimal logit gap finite",
        question: String.raw`A 10-class classifier is trained with label smoothing $\epsilon=0.1$: the target puts $1-\epsilon+\epsilon/K=0.91$ on the true class and $\epsilon/K=0.01$ on each other class. What logit gap between the true class and any other class minimizes the loss, and what is the minimum loss value? How does that differ from hard labels?`,
        hint: "Cross-entropy $H(q,p)$ is minimized over $p$ at $p=q$. Express the gap through the ratio of probabilities.",
        answer: [
          String.raw`For a fixed target distribution $q$, $H(q,p)=H(q)+\text{KL}(q\|p)$ is minimized exactly at $p=q$. So the optimal softmax output is $(0.91,0.01,\dots,0.01)$.`,
          String.raw`The ratio of true to other probabilities is $0.91/0.01=91$, so the optimal logit gap is $\ln91=4.511$. Logits beyond that gap are penalized.`,
          String.raw`The minimum loss is the entropy of the target: $-0.91\ln0.91-9\times0.01\ln0.01=0.0858+0.4145=0.500$ nats. A smoothed model can never reach a training loss below 0.500, which matters when reading loss curves.`,
          String.raw`With a hard label, $\text{KL}\to0$ only as $p_y\to1$, which needs the gap to grow without bound. Gradient descent keeps inflating logits, giving overconfident predictions and worse calibration. Smoothing bounds the logits and typically improves calibration, at the cost of some information in the logits about class similarity.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "The Hessian of cross-entropy in the logits",
        question: String.raw`Show that the Hessian of the cross-entropy loss with respect to the logits is $H=\text{diag}(p)-pp^{\mathsf T}$, that it is positive semidefinite, and that it is singular. Compute its eigenvalues for $p=(0.5,0.3,0.2)$ and say what the zero eigenvector means.`,
        hint: String.raw`Differentiate the gradient $p-\text{onehot}$ again. For the quadratic form, think of $v^{\mathsf T}Hv$ as a variance of $v$ under $p$.`,
        answer: [
          String.raw`The gradient is $p-\text{onehot}(y)$ and the one-hot part is constant, so $H=\partial p/\partial z$, the softmax Jacobian: $\partial p_i/\partial z_j=p_i(\delta_{ij}-p_j)$, i.e. $H=\text{diag}(p)-pp^{\mathsf T}$. It does not depend on the label.`,
          String.raw`For any $v$: $v^{\mathsf T}Hv=\sum_ip_iv_i^2-\big(\sum_ip_iv_i\big)^2=\text{Var}_{i\sim p}(v_i)\ge0$. So $H$ is positive semidefinite, and the loss is convex in the logits.`,
          String.raw`The variance is 0 exactly when $v$ is constant on the support of $p$. So $v=\mathbf 1$ satisfies $H\mathbf 1=0$: $H$ is singular. This is the shift invariance of softmax, and the loss is flat along that direction.`,
          String.raw`For $p=(0.5,0.3,0.2)$, $H=\begin{pmatrix}0.25&-0.15&-0.10\\-0.15&0.21&-0.06\\-0.10&-0.06&0.16\end{pmatrix}$. Numerically its eigenvalues are $0,\;0.232,\;0.388$. Rank is $K-1=2$. Curvature in the logits is at most about $0.39$ here, so a loss that is convex in logits is non-convex in the weights only because of the network.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Max-shifted softmax still returns infinity for a confident mistake",
        question: String.raw`In float32, logits are $(100,\,-120)$ and the true class is the second. A teammate computes softmax with max subtraction and then takes the log of the probability of the true class. What do they get, what is the correct loss, and what should they compute instead? What does the naive version without the shift return for logits $(100,0)$?`,
        hint: String.raw`Evaluate $e^{-220}$ in float32 (smallest positive about $1.4\times10^{-45}$). For the unshifted version, compare $e^{100}$ with the float32 maximum $3.4\times10^{38}$.`,
        answer: [
          String.raw`After the shift the logits are $(0,-220)$. The probability of the true class is $e^{-220}/(1+e^{-220})\approx e^{-220}\approx10^{-95.5}$, far below float32's smallest positive value, so it is 0. Then $\ln0=-\infty$ and the loss is $+\infty$, with a NaN gradient downstream.`,
          String.raw`The true loss is $220+\ln(1+e^{-220})\approx220$ nats, a perfectly ordinary number. The shift prevented overflow but cannot prevent underflow of the small probability.`,
          String.raw`Compute log-softmax directly: $\log p_y=z_y-m-\ln\sum_je^{z_j-m}=-120-100-\ln(1+e^{-220})=-220$. Everything is a difference of logits plus a log of a number in $[1,n]$. The gradient $p-\text{onehot}=(1,-1)$ is also finite.`,
          String.raw`Unshifted at $(100,0)$: $e^{100}=2.7\times10^{43}$ overflows float32 to infinity, the denominator is infinity and the probability is $\infty/\infty=\text{NaN}$. So there are two separate failures: overflow (cured by the shift) and underflow-then-log (cured only by fusing log and softmax).`
        ]
      }
    ]
  },
  "c:catastrophic-cancellation": {
    intro: "Subtracting nearly equal values removes their common leading digits. If the inputs were rounded, the few digits left can largely describe the rounding error rather than the quantity you wanted. This loss of relative accuracy is called catastrophic cancellation.",
    formula: String.raw`\sqrt{x+1}-\sqrt{x}=\frac{1}{\sqrt{x+1}+\sqrt{x}}\quad(x\ge0)`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Why E[X^2] - E[X]^2 returns a negative variance for prices near 10^9",
        problem: String.raw`A tick-data job stores prices as integer ticks and estimates variance as $E[X^2]-E[X]^2$ in float64. For the four values $10^9+4,\,10^9+7,\,10^9+13,\,10^9+16$ it returns $-128$. Compute the true population variance, explain the failure quantitatively, and give two stable fixes.`,
        steps: [
          "True variance: the mean is $10^9+10$ and the deviations are $-6,-3,3,6$. Population variance $=(36+9+9+36)/4=22.5$.",
          String.raw`Naive formula: $E[X^2]\approx1.00000002\times10^{18}$ and $E[X]^2\approx1.00000002\times10^{18}$. Doubles near $10^{18}$ are spaced $2^{59-52}=128$ apart. Each term carries rounding error up to 64, and the true answer 22.5 is smaller than one spacing, so the output is a multiple of 128: here $-128$.`,
          String.raw`Error amplification: subtraction of nearly equal numbers has condition number $(|a|+|b|)/|a-b|\approx2\times10^{18}/22.5\approx9\times10^{16}$. Multiplying by $u=1.1\times10^{-16}$ predicts a relative error of order 10 (that is, no correct digits), consistent with the result.`,
          String.raw`Fix 1, center first (two passes): compute the mean, then average $(x-\bar x)^2$. The deviations are small, so the squares are exact: $22.5$.`,
          String.raw`Fix 2, Welford's streaming update: $\delta=x-\mu$, $\mu\leftarrow\mu+\delta/k$, $M_2\leftarrow M_2+\delta(x-\mu)$, and the variance is $M_2/k$. It only ever combines quantities of the size of the spread, and returns 22.5 for this data. If a rough offset is known (the first price), subtract it before accumulating moments.`
        ],
        result: "True variance $22.5$; the raw-moment formula gives $-128$ because both moments are near $10^{18}$ where doubles are 128 apart. Use a centered or Welford computation (also for covariances and streaming features), and never ship a formula that subtracts two large nearly equal numbers."
      },
      {
        tag: "Real world · gradient checking",
        title: "Choosing a step size for finite differences",
        problem: String.raw`You gradient-check a custom loss by approximating $f'(x)\approx(f(x+h)-f(x))/h$ at $x=1$ for $f(x)=e^x$, where the true derivative is $e=2.71828\ldots$. In float64, what error do you see for $h=10^{-4},10^{-8},10^{-12},10^{-16}$? Choose $h$ for forward and central differences, and name a method with no cancellation.`,
        steps: [
          String.raw`Truncation error of the forward difference is $\tfrac h2f''(x)$, so relative error $\approx h/2$ here. Roundoff error is about $u\,|f|/h$, relative to $f'$: $\approx u/h$ with $u=1.1\times10^{-16}$. Total $\approx h/2+u/h$, minimized at $h\approx\sqrt{2u}=1.5\times10^{-8}$.`,
          String.raw`Measured relative errors: $h=10^{-4}$: $5.0\times10^{-5}$ (truncation). $h=10^{-8}$: $2.4\times10^{-9}$ (near the optimum). $h=10^{-12}$: $1.6\times10^{-4}$ (cancellation). $h=10^{-16}$: $x+h=x$ exactly, so the difference is 0 and the error is 100 percent.`,
          String.raw`Central difference $(f(x+h)-f(x-h))/(2h)$ has truncation $\tfrac{h^2}6f'''$, so the optimum is $h\approx u^{1/3}\approx5\times10^{-6}$ with error near $10^{-10}$. Measured at $h=10^{-6}$: $6.0\times10^{-11}$, far better than forward differences. Use $h\approx10^{-6}$ in float64 for gradient checks.`,
          String.raw`Complex-step differentiation: $f'(x)\approx\operatorname{Im}f(x+ih)/h$ has no subtraction at all, because the derivative arrives in the imaginary part. With $h=10^{-20}$ it returns $2.718281828459045$, correct to all digits.`,
          String.raw`Practical checklist: run gradient checks in float64 (float32 has only $10^{-7}$ precision, so cancellation dominates), compare with a relative error scaled by $\max(|a|,|b|)$, and expect agreement near $10^{-6}$ to $10^{-9}$, not $10^{-16}$.`
        ],
        result: String.raw`Forward differences are best near $h\approx10^{-8}$ (error $\sim10^{-9}$), central differences near $10^{-6}$ (error $\sim10^{-10}$), and complex-step is exact to machine precision. Making $h$ smaller is not better: below the optimum, cancellation grows like $u/h$, and at $h=10^{-16}$ the answer is entirely wrong.`
      }
    ],
    takeaway: "Choose a numerically stable algebraic form. It can help more than increasing precision. Specialized functions such as log1p and expm1 avoid common cancellation patterns.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Small root of a quadratic with huge coefficients",
        question: String.raw`Solve $x^2-10^{8}x+1=0$ in float64. Compute the small root with the textbook formula $x=\big(10^8-\sqrt{10^{16}-4}\big)/2$ and compare with the stable method. What is the relative error of the textbook answer?`,
        hint: "The product of the roots is $c/a=1$. Compute the large root without cancellation and then use Vieta.",
        answer: [
          String.raw`The exact roots are about $10^8-10^{-8}$ and $10^{-8}$. In float64, $\sqrt{10^{16}-4}$ is stored as $99999999.99999999$, within one ulp ($1.5\times10^{-8}$) of the true $10^8-2\times10^{-8}$.`,
          String.raw`The textbook small root subtracts two numbers near $10^8$: $(10^8-99999999.99999999)/2=7.45\times10^{-9}$, versus the true $1.0\times10^{-8}$. That is a 25.5 percent error from one rounding of the square root, which was magnified by cancellation.`,
          String.raw`Stable method: compute the root of larger magnitude with the sign that adds, $x_1=\big(10^8+\sqrt{10^{16}-4}\big)/2\approx10^8$, then use $x_1x_2=c/a=1$ to get $x_2=1/x_1=1.0\times10^{-8}$, correct to full precision. In general, $q=-\tfrac12\big(b+\text{sign}(b)\sqrt{b^2-4ac}\big)$, $x_1=q/a$, $x_2=c/q$.`,
          String.raw`The same pattern ($\sqrt{x+1}-\sqrt{x}=1/(\sqrt{x+1}+\sqrt x)$, $\log a-\log b=\log(a/b)$) is to rewrite so that no subtraction of nearly equal quantities happens.`
        ]
      },
      {
        tag: "Real world · ML libraries",
        title: "Why log1p, expm1 and sin-based identities exist",
        question: String.raw`A feature transform computes $\ln(1+x)$ for rare-event rates around $x=10^{-10}$. Compare the direct expression with log1p in float64 and float32, and do the same for $1-\cos x$ at $x=10^{-8}$. Where do such small-argument cases arise in machine learning?`,
        hint: "Form $1+x$ first. How many digits of $x$ survive when added to 1?",
        answer: [
          String.raw`float64: $1+10^{-10}$ rounds to $1.00000000010000000827\ldots$ (spacing $2.2\times10^{-16}$), so $\ln(1+x)=1.00000008274\times10^{-10}$, a relative error of $8.3\times10^{-8}$. log1p returns $9.9999999995\times10^{-11}$, accurate to full precision.`,
          "float32: $1+10^{-10}$ rounds to exactly 1, so the direct formula returns 0, a 100 percent error, while log1p still returns $10^{-10}$. A relative loss of 7 to 10 digits is typical.",
          String.raw`$1-\cos(10^{-8})$: $\cos(10^{-8})$ rounds to exactly 1 in float64, giving 0. The identity $1-\cos x=2\sin^2(x/2)$ gives $5.0\times10^{-17}$, the correct value $x^2/2$.`,
          String.raw`Where it shows up: softplus $\ln(1+e^{z})$, binary cross-entropy for probabilities near 0 or 1, hazard rates and survival models, log-odds of rare events, and variance of tiny perturbations. If a library offers log1p, expm1, logsigmoid or logaddexp, use it.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When is subtraction exact, and where does its error come from?",
        question: "In float32, take $a=1+10^{-7}$ and $b=1$. Compute $a-b$ in float32. Is the subtraction itself rounded? Explain the 19 percent error using the condition number of subtraction, and state Sterbenz's lemma.",
        hint: String.raw`First find the float32 nearest to $1+10^{-7}$. The spacing of float32 just above 1 is $1.19\times10^{-7}$.`,
        answer: [
          String.raw`The float32 spacing above 1 is $2^{-23}=1.19\times10^{-7}$, so $1+10^{-7}$ is stored as the nearer neighbor $1+1.19\times10^{-7}$ (the distance to 1 is $10^{-7}$, but to $1+1.19\times10^{-7}$ it is only $0.19\times10^{-7}$).`,
          String.raw`Then $a-b=1.19209\times10^{-7}$ instead of $10^{-7}$, a relative error of $0.192$. Sterbenz's lemma says that if $y/2\le x\le2y$ then $x-y$ is computed exactly. Here the subtraction is exact. The error was made earlier, when $a$ was stored.`,
          String.raw`If stored values carry relative errors $|\delta|\le u$, the error in $a-b$ is bounded by $u(|a|+|b|)/|a-b|$ in relative terms. With $u=5.96\times10^{-8}$ this is $5.96\times10^{-8}\times2/10^{-7}=1.19$ (a bound of 119 percent); the observed 19 percent is within it. The condition number of the subtraction is $(|a|+|b|)/|a-b|=2\times10^{7}$.`,
          "Conclusion: cancellation does not create error. It exposes the representation error that already exists in the operands, scaled by $(|a|+|b|)/|a-b|$. The fix is to avoid creating such operands: compute the small difference analytically ($x-y$ from a formula) instead of from two large rounded values."
        ]
      }
    ]
  },
  "c:conditioning-and-numerical-stability": {
    intro: "Conditioning is a property of the problem: do small changes in input cause large changes in its exact answer? Stability is about the algorithm: does its finite-precision calculation add much error? Even a good algorithm cannot always give a precise answer when the problem magnifies small data uncertainty.",
    formula: String.raw`\kappa_2(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}\quad\text{for a nonsingular square matrix}`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Why polynomial regression by the normal equations loses seven digits",
        problem: String.raw`You fit a degree-9 polynomial (10 coefficients) to 50 equally spaced points in $[0,1]$. The design matrix $A$ has two-norm condition number $\kappa(A)=3.6\times10^{6}$. Predict the accuracy of the coefficients from QR versus from the normal equations $A^{\mathsf T}Ax=A^{\mathsf T}y$ in float64, then say what remains unfixable.`,
        steps: [
          String.raw`Rule of thumb: a backward-stable solver returns relative error about $\kappa\,u$ with $u=1.1\times10^{-16}$. QR on $A$ should give about $3.6\times10^{6}\times1.1\times10^{-16}\approx4\times10^{-10}$.`,
          String.raw`The normal equations solve a system with matrix $A^{\mathsf T}A$, whose condition number is $\kappa(A)^2=1.27\times10^{13}$ (numerically $1.267\times10^{13}$). Expected error $\approx1.27\times10^{13}\times1.1\times10^{-16}\approx1.4\times10^{-3}$, so only about three correct digits remain.`,
          String.raw`Experiment (numpy, noise-free data $y=Ax_{\text{true}}$): QR gives a relative coefficient error of $3.5\times10^{-11}$, the normal equations $1.1\times10^{-4}$. The predicted bounds hold (actual errors are smaller than the worst-case estimate), and the ratio of errors is about $3\times10^{6}$, comparable to $\kappa$.`,
          String.raw`Why the square: $\sigma_i(A^{\mathsf T}A)=\sigma_i(A)^2$, so the ratio of extreme singular values squares. Forming $A^{\mathsf T}A$ also rounds the matrix, which a QR factorization avoids. Cholesky on $A^{\mathsf T}A$ breaks down altogether once $\kappa(A)^2\gtrsim10^{16}$.`,
          "What cannot be fixed: with noise of standard deviation $10^{-6}$ added to $y$, even QR returns coefficients with about 10 percent relative error. This is conditioning of the problem (nearly collinear monomials), not instability of the algorithm. Remedies are a better basis (Chebyshev or orthogonal polynomials), centering and scaling the input, lower degree, or regularization."
        ],
        result: String.raw`Use QR or SVD (or lstsq) rather than the normal equations: error $\sim\kappa u$ instead of $\sim\kappa^2u$. For this problem that is $10^{-11}$ versus $10^{-4}$. Conditioning tells you what accuracy any algorithm can reach; the algorithm decides whether you get there.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "A 1 basis point change in expected return flips the portfolio",
        problem: String.raw`Two assets each have 20 percent volatility and correlation $\rho=0.999$. Expected returns are 5.00 percent and 5.00 percent. The unconstrained mean-variance weights are proportional to $\Sigma^{-1}\mu$. The analyst revises the second return to 5.01 percent (1 basis point). Compute the old and new weights (normalized to sum to 1) and the condition number. How does a ridge term help?`,
        steps: [
          String.raw`$\Sigma=0.04\begin{pmatrix}1&0.999\\0.999&1\end{pmatrix}$ has eigenvalues $0.04(1\pm\rho)=0.07996$ and $0.00004$. Condition number $\kappa=(1+\rho)/(1-\rho)=1999$.`,
          String.raw`With $\mu=(0.05,0.05)$: $\Sigma^{-1}\mu=(0.6253,0.6253)$, normalized weights $(0.5,0.5)$. With $\mu=(0.05,0.0501)$: $\Sigma^{-1}\mu=(-0.6241,1.8759)$, normalized (divide by the sum $1.2518$) weights $(-0.498,\;1.498)$.`,
          String.raw`A 1 bp change (relative change $0.14$ percent in $\|\mu\|$) turned a balanced portfolio into 150 percent long, 50 percent short. The relative change in the raw solution is $2.0$ (200 percent), within the perturbation bound $\kappa\,\|\delta\mu\|/\|\mu\|=1999\times1.4\times10^{-3}=2.8$.`,
          String.raw`Mechanism: $\mu$ has almost no component along the small-eigenvalue direction $(1,-1)$, which has variance 0.00004. The optimizer divides that tiny component by 0.00004 (a factor of 25,000) while the common component is divided by 0.08, so noise in the difference direction is amplified about 2,000 times more, which is exactly $\kappa$.`,
          String.raw`Ridge / shrinkage: use $\Sigma+\lambda I$ with $\lambda=0.001$. The condition number drops to $78$, and the same 1 bp revision moves the weights only from $(0.50,0.50)$ to about $(0.46,\;0.54)$. The cost is a slightly biased estimator, a price worth paying when $\mu$ is estimated with far more noise than 1 bp.`
        ],
        result: String.raw`With $\kappa=1999$, a 1 bp change in an input swings the weights from $(50\%,50\%)$ to $(-50\%,150\%)$. The instability is in the problem (nearly collinear assets), not in the solver. Regularize (ridge, shrinkage, constraints, factor models) so that results depend on information you can actually estimate.`
      }
    ],
    takeaway: "Do not confuse a small residual with an accurate solution for an ill-conditioned system. Consider rescaling units, using a suitable numerical method, and revisiting whether the input can support the desired precision.",
    practice: [
      {
        tag: "Interview · data science",
        title: "How many digits does the Hilbert system lose?",
        question: String.raw`The $n\times n$ Hilbert matrix has $\kappa_2\approx1.5\times10^{10}$ for $n=8$ and $1.6\times10^{16}$ for $n=12$. Solve $Hx=H\mathbf 1$ in float64 (true answer all ones) and predict the accuracy from $\kappa$. What happens in float32 for $n=8$?`,
        hint: String.raw`Digits lost $\approx\log_{10}\kappa$, from about 16 digits available in float64 and 7 in float32.`,
        answer: [
          String.raw`For $n=8$, $\log_{10}\kappa=10.2$, so about $16-10=6$ digits remain. Measured: maximum error $1.3\times10^{-7}$, about 7 digits correct. The estimate is a bound, not an exact value, so it is consistent.`,
          String.raw`For $n=12$, $\kappa\approx1.6\times10^{16}\approx1/u$. No digit is guaranteed, and the measured maximum error is $0.28$: the solution is meaningless even though the residual is tiny.`,
          String.raw`float32 has $u=6\times10^{-8}$ and $\kappa u\approx1.5\times10^{10}\times6\times10^{-8}\approx900$. The solution for $n=8$ is garbage (measured error 6.8, on a true value of 1).`,
          String.raw`Lesson: a small residual $\|Hx-b\|$ does not mean a small error $\|x-x^*\|$. The error is bounded by $\kappa\times$ the relative residual. Always report the condition number (or an estimate such as numpy's cond) next to a linear solve whose inputs are noisy.`
        ]
      },
      {
        tag: "Real world · Gaussian processes",
        title: "Jitter to make a kernel matrix factorizable",
        question: String.raw`A Gaussian process uses an RBF kernel (length scale 1) on 100 points in $[0,1]$. Cholesky fails on the kernel matrix $K$. The numerical condition number exceeds $10^{19}$ and the computed smallest eigenvalues are slightly negative. Explain, and show how adding $\lambda I$ with $\lambda=10^{-6}$ changes the condition number. What is the cost?`,
        hint: String.raw`Eigenvalues of $K+\lambda I$ are $\lambda_i+\lambda$, so $\kappa(K+\lambda I)=(\lambda_{\max}+\lambda)/(\lambda_{\min}+\lambda)$.`,
        answer: [
          String.raw`A smooth kernel on closely packed points yields columns that are nearly linearly dependent: eigenvalues decay roughly exponentially, with $\lambda_{\max}\approx92$ and the rest falling to below $10^{-14}$. Rounding errors of size $u\,\lambda_{\max}\approx10^{-14}$ make the smallest computed eigenvalues negative, so $K$ is not numerically positive definite and Cholesky stops.`,
          String.raw`With $\lambda=10^{-6}$ the smallest eigenvalue is at least $10^{-6}$, so $\kappa\le(92+10^{-6})/10^{-6}\approx9.2\times10^{7}$ (measured $9.24\times10^{7}$). Cholesky succeeds. With $\lambda=10^{-8}$ it also succeeds, at $\kappa\approx9.2\times10^{9}$.`,
          String.raw`The cost: the model is now a GP with noise variance $\lambda$, so it no longer interpolates exactly, and predictions can differ in the directions of small eigenvalues. For noisy data one adds a real noise variance anyway, which provides the same conditioning for free.`,
          "Alternatives: use float64 (never float32 for GPs), pick a larger-noise model, use a low-rank approximation (inducing points), or use an eigendecomposition with truncation of tiny eigenvalues."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "A well-conditioned system solved by an unstable algorithm",
        question: String.raw`Solve $\begin{pmatrix}10^{-20}&1\\1&1\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$ by Gaussian elimination without pivoting in float64. Compute the condition number, the exact solution, and the computed solution, and explain how this differs from an ill-conditioned problem.`,
        hint: "The pivot is $10^{-20}$. Compute the multiplier and what $1-10^{20}$ becomes in float64.",
        answer: [
          String.raw`The condition number is $\kappa_2=2.618$, and the exact solution is $x\approx(1,1)$ (precisely $x_2=0.99999999999999999999$, $x_1\approx1$). The problem is very well conditioned.`,
          String.raw`Elimination without pivoting uses multiplier $l_{21}=1/10^{-20}=10^{20}$. Then $u_{22}=1-10^{20}\cdot1=-10^{20}$ (the 1 is lost) and the right-hand side becomes $2-10^{20}\cdot1=-10^{20}$. Back-substitution: $x_2=(-10^{20})/(-10^{20})=1$, and $x_1=(1-1\cdot1)/10^{-20}=0$. The computed $x_1=0$ instead of 1: 100 percent error.`,
          "The failure is element growth: entries of $L$ and $U$ are $10^{20}$ while those of $A$ are $O(1)$, so the factorization is not backward stable. Partial pivoting swaps the rows, makes every multiplier at most 1, and returns $(1,1)$.",
          String.raw`Two independent notions: conditioning is a property of the problem ($\kappa$), stability is a property of the algorithm. Forward error $\approx\kappa\times$ backward error. A stable algorithm on an ill-conditioned problem loses digits unavoidably (Hilbert); an unstable algorithm on a well-conditioned problem fails needlessly (this example).`
        ]
      },
      {
        tag: "Real world · optimization",
        title: "Condition number sets the number of gradient descent steps",
        question: String.raw`Gradient descent with the best constant step $2/(L+\mu)$ on a quadratic whose Hessian eigenvalues lie in $[\mu,L]$ contracts the error by $(\kappa-1)/(\kappa+1)$ per step. How many steps reduce the error by $10^{6}$ for $\kappa=10,100,1000$? How many does conjugate gradient need (bound) at $\kappa=100$? Why do normalization layers and Adam-type preconditioners matter?`,
        hint: String.raw`Solve $\big(\tfrac{\kappa-1}{\kappa+1}\big)^k=10^{-6}$ for $k$. For CG use $k\approx\tfrac12\sqrt\kappa\ln(2/\varepsilon)$.`,
        answer: [
          String.raw`$k=\ln10^{6}/\ln\frac{\kappa+1}{\kappa-1}=13.82/\ln\frac{\kappa+1}{\kappa-1}$. For $\kappa=10$: $\ln(11/9)=0.2007$, $k=68.8\approx69$. For $\kappa=100$: contraction $0.9802$, $k=690.8\approx691$. For $\kappa=1000$: $k=6907.8\approx6908$.`,
          String.raw`For large $\kappa$, $\ln\frac{\kappa+1}{\kappa-1}\approx2/\kappa$ so $k\approx\tfrac\kappa2\ln10^{6}=6.9\,\kappa$: iterations grow linearly with the condition number. A tenfold worse conditioning costs tenfold more steps.`,
          String.raw`Conjugate gradient needs $\approx\tfrac12\sqrt\kappa\ln(2\times10^{6})=\tfrac12\times10\times14.5\approx73$ iterations at $\kappa=100$, scaling as $\sqrt\kappa$. (The bound is for exact arithmetic; it holds loosely in floating point.)`,
          String.raw`In deep learning $\kappa$ is that of the loss Hessian (or its Gauss-Newton part), and it is often huge. Normalization layers, good initialization and residual connections make the landscape better conditioned; Adam-style diagonal preconditioning (and curvature-aware optimizers) rescales coordinates so the effective $\kappa$ is smaller. The practical goal is to lower $\kappa$ without changing the minimizer.`
        ]
      }
    ]
  },
  "c:vectorisation-and-broadcasting-for-speed": {
    intro: "Vectorisation expresses the same operation on many items at once, so a library can loop in compiled code. Broadcasting lets size-one dimensions act as if repeated without explicitly building copies. Compare shapes from the right; corresponding dimensions must be equal or one of them must be one.",
    formula: String.raw`X\in\mathbb R^{n\times d},\quad \mu\in\mathbb R^d,\qquad Y_{ij}=X_{ij}-\mu_j`,
    visual: {kind:"flow",steps:["Start with a matrix $(n,d)$","Align $d$ feature means with columns","Subtract to keep shape $(n,d)$"],caption:"The mean vector is reused across rows without copying it into an equally large input matrix."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Pairwise squared distances with broadcasting and a matrix multiply",
        problem: String.raw`Given $X\in\mathbb R^{n\times d}$ and $Y\in\mathbb R^{m\times d}$, compute the $n\times m$ matrix of squared Euclidean distances without Python loops and without building the $(n,m,d)$ difference tensor. Work it through for $X=\begin{pmatrix}1&0\\0&2\end{pmatrix}$, $Y=\begin{pmatrix}1&1\\3&0\end{pmatrix}$ and state the numerical caveat.`,
        steps: [
          String.raw`Expand the square: $\|x_i-y_j\|^2=\|x_i\|^2+\|y_j\|^2-2\,x_i^{\mathsf T}y_j$. Each of the three terms is cheap: row norms are length-$n$ and length-$m$ vectors, and the cross term is one matrix product $XY^{\mathsf T}$ of shape $(n,m)$.`,
          String.raw`Shapes: $\|x\|^2$ reshaped to $(n,1)$, $\|y\|^2$ reshaped to $(1,m)$, $XY^{\mathsf T}$ of shape $(n,m)$. Broadcasting aligns trailing dimensions and stretches the size-1 axes, so $D=\|x\|^2[:,\text{None}]+\|y\|^2[\text{None},:]-2XY^{\mathsf T}$ has shape $(n,m)$.`,
          String.raw`Numbers: $\|x\|^2=(1,4)$, $\|y\|^2=(2,9)$, $XY^{\mathsf T}=\begin{pmatrix}1&3\\2&0\end{pmatrix}$. Then $D=\begin{pmatrix}1+2-2&1+9-6\\4+2-4&4+9-0\end{pmatrix}=\begin{pmatrix}1&4\\2&13\end{pmatrix}$. Check one entry directly: $\|(0,2)-(3,0)\|^2=9+4=13$. Matches.`,
          String.raw`Cost: the broadcast-difference version stores $n\,m\,d$ numbers; the matmul version stores $n\,m$ and uses a highly optimized GEMM ($2nmd$ flops). For $n=m=10^4$ and $d=256$ that is $2.56\times10^{10}$ numbers (102 GB in float32) versus $10^{8}$ (400 MB).`,
          String.raw`Caveat: for nearly identical vectors the formula subtracts large equal terms (cancellation). Rounding can return a small negative squared distance, so clip with $\max(D,0)$ before a square root, and use float64 or exact differences when you need accuracy near 0.`
        ],
        result: String.raw`$D=\begin{pmatrix}1&4\\2&13\end{pmatrix}$. The norm-plus-matmul expansion replaces an $(n,m,d)$ intermediate by an $(n,m)$ one and leans on GEMM, which is the standard way to implement kNN, k-means and kernel matrices. Remember to clip negatives from cancellation.`
      },
      {
        tag: "Real world · search ranking",
        title: "Batch cosine retrieval over a million embeddings",
        problem: "A search service holds 1,000,000 item embeddings of dimension 128 in float32 and scores 64 queries at a time, returning the top 10 by cosine similarity. Size the memory and compute, state the vectorized algorithm and where it can go wrong.",
        steps: [
          String.raw`Index size: $10^{6}\times128\times4\text{ B}=512$ MB. Store it row-normalized once, so cosine similarity equals the dot product: $\cos(q,v)=\dfrac{q^{\mathsf T}v}{\|q\|\|v\|}=\hat q^{\mathsf T}\hat v$.`,
          String.raw`Scores: one GEMM $\hat Q\hat V^{\mathsf T}$ with shapes $(64,128)\times(128,10^{6})\to(64,10^{6})$. Output memory $64\times10^{6}\times4\text{ B}=256$ MB. Compute $2\times64\times10^{6}\times128=1.64\times10^{10}$ flops, roughly 16 GFLOP per batch.`,
          "Top-10: use a partial selection (argpartition or a top-k kernel), $O(N)$ per query, rather than sorting $10^{6}$ scores. Selecting then sorting only the 10 winners is much cheaper.",
          "Memory: if scores would not fit, process the index in blocks of, say, $10^{5}$ rows: each block gives a $(64,10^{5})$ score tile (25.6 MB), keep a running top-10 per query, and merge. Same flops, bounded memory.",
          String.raw`Pitfalls: normalizing queries with zero norm (divide by $\max(\|q\|,10^{-12})$), mixing a normalized index with unnormalized queries (changes ranking only by a per-query constant, which is harmless for a single query but breaks comparison of scores across queries), and float16 scores with many near-ties.`
        ],
        result: String.raw`512 MB index, 256 MB of scores and about 16 GFLOP per 64-query batch, all via one matrix multiply plus a partial top-k. Vectorizing means choosing the layout (normalize once, batch queries, block the index) so the heavy work is a few large GEMMs instead of $64\times10^{6}$ Python-level operations.`
      }
    ],
    takeaway: "Broadcast inputs can be cheap, but the result may still be huge. Check shapes and allocation sizes before building a pairwise tensor.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Predict the broadcast shape (and the silent bug)",
        question: "What are the broadcast shapes of $(8,1,6,1)$ with $(7,1,5)$, of $(5,)$ with $(5,1)$, and of $(3,4)$ with $(3,)$? Which case is a classic source of an accidental $(n,n)$ array, and when does shape mismatch go undetected?",
        hint: "Right-align the shapes, pad the shorter one with leading 1s, and check each pair of dimensions: equal, or one of them is 1.",
        answer: [
          String.raw`$(8,1,6,1)$ and $(7,1,5)$ becomes $(8,1,6,1)$ and $(1,7,1,5)$. Pairwise: $8\text{ vs }1\to8$, $1\text{ vs }7\to7$, $6\text{ vs }1\to6$, $1\text{ vs }5\to5$. Result $(8,7,6,5)$.`,
          String.raw`$(5,)$ with $(5,1)$: pad to $(1,5)$ and $(5,1)$, result $(5,5)$. This is the classic bug: subtracting a column from a vector, such as y_pred of shape $(n,)$ minus y_true of shape $(n,1)$, silently creates an $n\times n$ matrix whose mean is a meaningless loss, and memory explodes for large $n$.`,
          "$(3,4)$ with $(3,)$: the trailing dimensions are 4 vs 3, which mismatch, so NumPy raises an error. The fix is to reshape to $(3,1)$ so that the vector applies per row.",
          "The undetected case is a square array: $(n,n)$ with $(n,)$ broadcasts along the last axis whether you meant rows or columns. Defensive habits: write shapes in comments, use keepdims=True for reductions, and assert shapes at function boundaries."
        ]
      },
      {
        tag: "Real world · data pipelines",
        title: "Standardize features along the right axis",
        question: String.raw`For $X=\begin{pmatrix}1&2&3\\4&5&9\\7&8&6\end{pmatrix}$, compute the per-column means, and compare $X-\text{mean}(X,\text{axis}=1)$ (no keepdims) with the correct row-centered result. Which one does the code silently produce for a square matrix, and how do you prevent it?`,
        hint: "A reduction over axis 1 returns shape $(3,)$, and a $(3,)$ array broadcasts along the last axis, not the first.",
        answer: [
          String.raw`Column means (axis 0): $(4,5,6)$. Standardizing features means subtracting these from each column, $X-\text{mean}(X,\text{axis}=0)$, which broadcasts correctly because $(3,)$ aligns with the 3 columns.`,
          String.raw`Row means (axis 1): $(2,6,7)$, shape $(3,)$. Without keepdims, $X-(2,6,7)$ subtracts 2 from column 0, 6 from column 1, 7 from column 2, giving $\begin{pmatrix}-1&-4&-4\\2&-1&2\\5&2&-1\end{pmatrix}$, which is not row centering.`,
          String.raw`The correct row-centered matrix uses shape $(3,1)$ means: $\begin{pmatrix}-1&0&1\\-2&-1&3\\0&1&-1\end{pmatrix}$, where each row has zero mean.`,
          "For a non-square array, say $(5,3)$, the wrong version raises a shape error. For a square array it runs and quietly returns garbage, so unit tests with square toy matrices can pass while production fails. Use keepdims=True, test with non-square shapes, and compute training-set statistics once and reuse them at serving time to avoid train and serve skew."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Attention masks: stride-zero views and the batch-equals-length bug",
        question: "Attention scores have shape $(B,H,T,T)$. A padding mask has shape $(B,1,1,T)$ and a causal mask $(1,1,T,T)$. Does broadcasting copy the mask? What are the strides of the broadcast view? What happens if you pass a $(B,T)$ mask directly and $B=T$?",
        hint: "Broadcasting a size-1 axis gives it stride 0. Check which axes of the scores a $(B,T)$ array would align with.",
        answer: [
          "No copy: broadcasting creates a view in which each size-1 axis is read with stride 0, so the same memory is revisited. For a float64 mask of shape $(2,1,1,4)$ broadcast to $(2,3,4,4)$ the strides are $(32,0,0,8)$ bytes, and the view shares memory with the original (confirmed in NumPy). The result of an arithmetic operation, however, is materialized at the full $(B,H,T,T)$ size.",
          "Writing into a broadcast view is not allowed (it is read-only), because many positions alias one memory cell.",
          String.raw`A $(B,T)$ mask aligns with the last two axes $(T,T)$. If $B\ne T$ you get an error. If $B=T$ it broadcasts silently as a $(T,T)$ mask over every batch and head, so each batch element is masked as if it were a different query position: wrong, yet no error. It looks like a causal or padding pattern and may even train.`,
          String.raw`Always reshape explicitly: padding mask $\to(B,1,1,T)$, causal $\to(1,1,T,T)$, and test with $B\ne T\ne H$ so that axes cannot be confused. Add the masks once and cast to a finite large negative, as discussed for fully masked rows.`
        ]
      },
      {
        tag: "Real world · similarity search",
        title: "Budget the all-pairs distance tensor",
        question: "You must compare 10,000 queries against 10,000 references with 256 features in float32. How large is the broadcast difference tensor? How large are the matmul-based scores, and how would you process the problem in blocks of 1,000 queries? What numerical care does the matmul form need?",
        hint: "Count elements, multiply by 4 bytes. The difference tensor has shape $(n,m,d)$, the score matrix $(n,m)$.",
        answer: [
          String.raw`Difference tensor: $10^4\times10^4\times256=2.56\times10^{10}$ elements $\times4$ B $=102.4$ GB. That exceeds any single accelerator and most servers.`,
          String.raw`Matmul scores: $10^4\times10^4=10^8$ elements, $400$ MB. The compute is $2nmd=5.12\times10^{10}$ flops, a fraction of a second on a modern GPU. Blocks of 1,000 queries give $(1000,10^4)$ tiles of 40 MB.`,
          String.raw`Blocked loop: for each block compute $D_{\text{block}}=\|x\|^2+\|y\|^2-2XY^{\mathsf T}$ and immediately reduce (top-k or argmin) so that only the winners are kept. Peak memory is the tile plus the inputs, about 40 MB plus 10 MB for the embeddings.`,
          String.raw`Numerics: the norm expansion cancels when $x\approx y$ and can return tiny negative values. Clip with $\max(0,\cdot)$, and for near-duplicate detection (where the smallest distances are what you want) recompute the exact difference for the few candidates or use float64 for that stage.`
        ]
      }
    ]
  },
  "c:neurons-as-linear-maps-plus-nonlinearities": {
    intro: "A neuron starts with a weighted sum of its inputs and adds a bias, a constant offset. An activation then changes that score. The weighted sum picks out a direction in the input space; the activation lets the network represent patterns beyond a single straight-line rule.",
    formula: String.raw`z=w^{\mathsf T}x+b,\qquad a=\phi(z),\qquad \operatorname{ReLU}(z)=\max(0,z)`,
    visual: {kind:"flow",steps:["Weight and add the inputs","Add bias $b$","Apply activation"],caption:"The bias moves the activation threshold without changing the feature weights."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Build XOR with two ReLU units and prove affine layers cannot",
        problem: String.raw`Construct a network with one hidden layer of two ReLU units that computes XOR on the inputs $(x_1,x_2)\in\{0,1\}^2$ exactly. Then prove that no stack of affine layers followed by a single threshold can compute XOR, no matter how many layers it has.`,
        steps: [
          String.raw`Collapse the affine stack first: $W_3(W_2(W_1x+b_1)+b_2)+b_3=Wx+b$ for $W=W_3W_2W_1$ and a combined bias $b$. Thresholding $w^{\mathsf T}x+b>0$ gives a half-plane, so depth adds nothing without a nonlinearity.`,
          String.raw`Suppose a half-plane gave XOR: $w_1+b>0$ and $w_2+b>0$ for the inputs $(1,0)$ and $(0,1)$, while $b\le0$ and $w_1+w_2+b\le0$ for $(0,0)$ and $(1,1)$. Adding the first two: $w_1+w_2+2b>0$. But $w_1+w_2+2b=(w_1+w_2+b)+b\le0$. Contradiction, so no such $w,b$ exist.`,
          String.raw`Construction: let $s=x_1+x_2$ and use $h_1=\text{ReLU}(s)$, $h_2=\text{ReLU}(s-1)$ and output $y=h_1-2h_2$. Parameters: first-layer weights are all ones with biases $(0,-1)$, and the output weights are $(1,-2)$, so 6 numbers in total.`,
          "Truth table: $(0,0)$: $s=0$, $h=(0,0)$, $y=0$. $(1,0)$ and $(0,1)$: $s=1$, $h=(1,0)$, $y=1$. $(1,1)$: $s=2$, $h=(2,1)$, $y=2-2=0$. This is XOR.",
          String.raw`Geometry: $y=\text{ReLU}(s)-2\,\text{ReLU}(s-1)$ is a tent in $s$: rising with slope 1 on $[0,1]$ and falling with slope $-1$ afterward. The hidden layer folds the plane along $s=1$, which turns the two opposite corners into the same side. This "fold, then separate linearly" is how ReLU layers create nonlinear decision regions.`
        ],
        result: String.raw`The two-unit ReLU network $y=\text{ReLU}(x_1+x_2)-2\,\text{ReLU}(x_1+x_2-1)$ computes XOR exactly, while any composition of affine maps is still affine and its threshold is a half-plane that cannot separate XOR. The nonlinearity, not the number of layers, supplies the expressive power.`
      },
      {
        tag: "Real world · LLM architecture",
        title: "Count the parameters of a Llama-style feed-forward block",
        problem: String.raw`A 7-billion-parameter decoder has $d=4096$, 32 layers, a vocabulary of 32,000 and a gated feed-forward block $\text{down}\big(\text{SiLU}(\text{gate}\,x)\odot\text{up}\,x\big)$ with hidden width 11,008. How many parameters does one feed-forward block have, what share of the model is it, and what would be lost without the nonlinearity?`,
        steps: [
          String.raw`Each neuron is a linear map plus a nonlinearity. The gate and up projections each map $d\to h$, and the down projection maps $h\to d$, all without bias: $3dh=3\times4096\times11008=135{,}266{,}304$ parameters per layer.`,
          String.raw`Attention has four $d\times d$ matrices ($W_Q,W_K,W_V,W_O$): $4d^2=67{,}108{,}864$ per layer. Two RMSNorm gains add $2d$. Across 32 layers: feed-forward $4.3285\times10^{9}$, attention $2.1475\times10^{9}$. Input and output embeddings (untied) add $2\times32000\times4096=262{,}144{,}000$, and the final norm adds 4,096.`,
          String.raw`Total $=6{,}738{,}415{,}616$ parameters (6.74 billion), matching the published size of the model. The feed-forward blocks hold $4.3285\times10^{9}/6.738\times10^{9}=64.2$ percent of all weights.`,
          String.raw`Why 11,008: a classic ReLU or GELU block with $4d$ hidden units has $2\cdot d\cdot4d=8d^2=134{,}217{,}728$ parameters (plus biases). A gated block has three matrices, so the width is reduced to about $\tfrac83d=10{,}923$ and rounded up to a hardware-friendly multiple of 256, giving 11,008 and 0.8 percent more parameters than $8d^2$.`,
          String.raw`Without any activation a two-matrix block collapses: $W_{\text{down}}W_{\text{up}}$ is a single $d\times d$ matrix with $4096^2=16.8$ million parameters and rank at most $d$, although the two factors store $2dh=90$ million. The activation is what makes the extra width $h>d$ useful.`
        ],
        result: "One block has 135,266,304 parameters, about 64 percent of the model; the whole model is 6.74 billion parameters. Most of a transformer's weights and flops are in these linear-plus-nonlinearity blocks, which explains why quantization, sparsity and mixture-of-experts work focuses on the feed-forward layers."
      }
    ],
    takeaway: "The map is strictly linear only when the bias is zero; with a bias it is affine. Stacking affine layers without nonlinearities still gives one affine map.",
    practice: [
      {
        tag: "Interview · AI research",
        title: "How many linear pieces can one ReLU layer create?",
        question: String.raw`A one-hidden-layer ReLU network takes inputs in $\mathbb R^2$ and has $n$ hidden units. It is piecewise linear. What is the maximum number of linear regions? Evaluate for $n=3$ and $n=4$, and say how the answer changes in $d$ dimensions and with depth.`,
        hint: "Each unit switches on or off across a line. Count regions cut out by $n$ lines in general position.",
        answer: [
          String.raw`The function is linear wherever the on/off pattern of all hidden units is fixed. Unit $i$ changes state across the line $w_i^{\mathsf T}x+b_i=0$, so the regions are the cells of an arrangement of $n$ lines.`,
          String.raw`$n$ lines in general position cut the plane into $1+n+\binom n2$ regions (each new line is cut by the previous ones into $k$ segments and adds $k$ new regions). So $n=3$ gives $1+3+3=7$ and $n=4$ gives $1+4+6=11$.`,
          String.raw`In $\mathbb R^d$ the bound is $\sum_{k=0}^{d}\binom nk$, which is polynomial in $n$ for a fixed $d$.`,
          "Depth changes growth: a second layer's boundaries bend within the regions of the first, so compositions can multiply the count, giving counts that grow exponentially with depth for suitable weights. That is one reason depth is more parameter-efficient than width for some function classes. The bound is a maximum: trained networks use far fewer regions."
        ]
      },
      {
        tag: "Real world · training diagnostics",
        title: "Diagnose a dead ReLU from its bias",
        question: String.raw`A hidden unit has $\|w\|=1$ and bias $b=-3$. Inputs are standard normal, so $w^{\mathsf T}x\sim\mathcal N(0,1)$. What fraction of examples activate it, how many activations do you expect in a batch of 256, and what happens to the gradient? Compare $b=0$ and $b=-1$, and list two remedies.`,
        hint: String.raw`The unit is active when $z=w^{\mathsf T}x+b>0$, that is $w^{\mathsf T}x>-b$. Use the normal tail probability.`,
        answer: [
          "Active when $N(0,1)>3$: probability $0.00135$. For $b=-1$: $P(N>1)=0.159$. For $b=0$: $0.5$.",
          String.raw`With $b=-3$ a batch of 256 contains on average $256\times0.00135=0.35$ active examples, so most batches have none. The gradient with respect to the weights and bias is exactly 0 for inactive examples (ReLU slope is 0), so the unit learns almost nothing: it is effectively dead.`,
          "How a unit gets there: one large update (high learning rate, a gradient spike) pushes the bias very negative. Since there is no gradient to push it back, the state is absorbing. In a layer one monitors the fraction of units that fire on fewer than, say, 1 percent of examples.",
          "Remedies: lower or warm up the learning rate, normalize pre-activations (batch or layer norm) so the bias scale is controlled, or use leaky ReLU, GELU or SiLU, which have nonzero slope for negative inputs and can recover."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Read a single neuron geometrically",
        question: "A logistic neuron has $w=(3,4)$, $b=-10$. For $x=(2,3)$, compute the score, the signed distance to the decision boundary and the output probability. Then double $w$ and $b$: what changes and what does not? What does the norm of $w$ control?",
        hint: String.raw`The signed distance from $x$ to the hyperplane $w^{\mathsf T}x+b=0$ is $(w^{\mathsf T}x+b)/\|w\|$.`,
        answer: [
          String.raw`Score $z=3\cdot2+4\cdot3-10=8$. $\|w\|=5$, so the signed distance is $8/5=1.6$ on the positive side. Probability $\sigma(8)=0.99966$.`,
          "Check that the boundary is where you think: $x=(2,1)$ gives $6+4-10=0$, so it lies on the line $3x_1+4x_2=10$, whose normal vector is $w$.",
          String.raw`Doubling to $(6,8)$ and $b=-20$ gives the same line and the same distance $16/10=1.6$, but the score is 16 and the probability is $\sigma(16)=1-1.1\times10^{-7}$. The location of the boundary is set by the direction of $w$ and the ratio $b/\|w\|$ (here, offset $10/5=2$ from the origin); the norm $\|w\|$ sets the steepness, that is, the confidence at a given distance.`,
          "Consequence: in training, weight norm grows to make predictions more confident on separable data, which is why weight decay or label smoothing control overconfidence, and why the raw weight of one neuron is not a direction of feature importance unless inputs are standardized."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Depth without nonlinearity buys rank limits, not power",
        question: String.raw`A "network" has layers $100\to10\to100$ with no activation. What is the maximum rank of the end-to-end matrix, how many parameters does the factorization have versus a full $100\times100$ map, and when is a bottleneck useful? What would you say about the optimization of deep linear networks?`,
        hint: String.raw`$\text{rank}(AB)\le\min(\text{rank}A,\text{rank}B)$.`,
        answer: [
          String.raw`The end-to-end map is $W_2W_1$ with $W_1\in\mathbb R^{10\times100}$, $W_2\in\mathbb R^{100\times10}$. Its rank is at most 10 (numerically a random product has rank exactly 10 in a $100\times100$ matrix).`,
          String.raw`Parameters: $10\times100+100\times10=2{,}000$ versus $10{,}000$ for a full matrix: five times fewer. The restriction is real: only 10 independent directions survive. Such a factorization is exactly what low-rank adaptation and linear autoencoders (PCA) use.`,
          String.raw`If the middle width is at least $\min(d_{\text{in}},d_{\text{out}})$ there is no rank restriction and the product can be any matrix, so extra linear layers are redundant for expressiveness. They change only the optimization path and the implicit regularization.`,
          "Deep linear networks are still non-convex in the weights (the loss in $(W_1,W_2)$ has saddle points), but it is known that every local minimum is a global minimum for them. This is a standard toy model for analyzing initialization and learning dynamics."
        ]
      }
    ]
  },
  "c:universal-approximation-intuition": {
    intro: "A ReLU makes a hinge: zero before its threshold and a line after it. Combining many such hinges lets you bend a piecewise linear curve many times. More generally, suitable networks can approximate continuous functions on compact domains to any requested accuracy if they have enough capacity.",
    formula: String.raw`s(x)=a+bx+\sum_{k=1}^K c_k\max(0,x-t_k)`,
    visual: {kind:"plot",x:"input x",y:"output",series:[{label:"Two added hinges",points:[[-1,0],[0,0],[1,1],[2,1],[3,1]]}],caption:"The first hinge turns the slope on at zero. The second changes the slope back to zero at one."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Build a ReLU approximation of x^2 and say how many units you need",
        problem: String.raw`Construct an explicit one-hidden-layer ReLU network that approximates $f(x)=x^2$ on $[0,1]$ with $K=10$ equal pieces and compute its maximum error. How many hinge units are needed for a target uniform error $\varepsilon=10^{-4}$, and how does this scale?`,
        steps: [
          String.raw`Use knots $t_k=k/K$ and interpolate $f$ at the knots, so the network equals $x^2$ at each knot and is linear between them. On $[t_k,t_{k+1}]$ the chord slope is $\dfrac{t_{k+1}^2-t_k^2}{1/K}=t_k+t_{k+1}=\dfrac{2k+1}{K}$.`,
          String.raw`The slope increases by $\dfrac{2k+1}{K}-\dfrac{2k-1}{K}=\dfrac2K$ at each interior knot, so each knot gets a hinge with coefficient $2/K=0.2$. The initial slope is $1/K=0.1$. Therefore $$s(x)=0.1\,x+0.2\sum_{k=1}^{9}\max(0,\,x-0.1k).$$ This has 9 hinge units (plus a linear skip term, or two ReLUs).`,
          String.raw`Error on one piece: $f$ is convex, so the chord lies above it and the maximum gap is at the midpoint. For $x^2$ on a width-$h$ cell the gap is $h^2/4$ (the general bound is $h^2\max|f''|/8=2h^2/8$). With $h=0.1$ the maximum error is $0.0025$. A fine-grid numerical check gives $0.0025$ exactly.`,
          String.raw`Solve $h^2/4\le\varepsilon$: $h\le2\sqrt\varepsilon$, so $K\ge1/(2\sqrt\varepsilon)$. For $\varepsilon=10^{-4}$: $K=50$ pieces, 49 hinge units (numerically the error at $K=50$ is $10^{-4}$).`,
          String.raw`Scaling: for a smooth function the number of units grows like $\varepsilon^{-1/2}$ in one dimension. In $d$ dimensions the grid construction needs about $\varepsilon^{-d/2}$ units, the curse of dimensionality. The universal approximation theorem guarantees such a network exists but says nothing about this count or about training.`
        ],
        result: String.raw`$s(x)=0.1x+0.2\sum_{k=1}^{9}\max(0,x-0.1k)$ has maximum error $0.0025$ on $[0,1]$; reaching $10^{-4}$ needs 50 pieces (49 hinges), with $K\propto\varepsilon^{-1/2}$. Piecewise-linear approximation error falls only quadratically in the cell width.`
      },
      {
        tag: "Real world · derivatives pricing",
        title: "A piecewise-linear surrogate for a Black-Scholes call price",
        problem: String.raw`A bank wants a ReLU surrogate for a European call price $C(S)$ over spot $S\in[50,150]$ with strike 100, volatility 20 percent, one year to expiry and zero rates. How many equal linear pieces keep the price error under about 1 cent? What does the surrogate do to the Greeks?`,
        steps: [
          String.raw`$C$ is convex in $S$. Its second derivative is the gamma $\Gamma(S)=\varphi(d_1)/(S\sigma\sqrt T)$ with $d_1=\big(\ln(S/K)+\sigma^2T/2\big)/(\sigma\sqrt T)$. At $S=100$: $d_1=0.1$, $\varphi(0.1)=0.397$, so $\Gamma=0.397/(100\times0.2)=0.0198$.`,
          String.raw`Over $[50,150]$ gamma peaks at about $0.0208$ near $S\approx94$. Linear interpolation on cells of width $h$ has error at most $h^2\max\Gamma/8$.`,
          String.raw`Target 0.01: $h^2\le8\times0.01/0.0208=3.85$, so $h\le1.96$. With 50 equal pieces ($h=2$): bound $4\times0.0208/8=0.0104$. A numerical check gives a maximum error of $0.01037$ (just over 1 cent). With 100 pieces ($h=1$) the error is $0.0026$ (a quarter of a cent). With 25 pieces it is $0.041$.`,
          String.raw`So about 50 to 60 hinge units suffice in one dimension. A network with that many ReLU units placed at the knots reproduces the interpolant exactly (up to training error), and the number scales like $\varepsilon^{-1/2}$.`,
          "Greeks: the derivative of a piecewise-linear surrogate is piecewise constant, so delta is a staircase and gamma is zero between knots with spikes at the knots. Risk reports that need smooth Greeks should use a smooth activation (softplus, GELU, tanh) or train on delta as well (differential learning), then check gamma separately."
        ],
        result: String.raw`Fifty linear pieces ($h=2$) bound the price error near 1 cent and one hundred pieces near a quarter of a cent, consistent with $h^2\max\Gamma/8$. For pricing surrogates the approximation theorem is the easy part. Smoothness of the Greeks, accuracy near the strike and extrapolation outside the trained spot range decide whether the model is usable.`
      }
    ],
    takeaway: "Existence is not a training guarantee or a bound on the number of examples needed. The approximation is promised on the chosen domain, not for arbitrary extrapolation.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Tents as building blocks",
        question: String.raw`Show that $T(x)=\max(0,x)-2\max(0,x-1)+\max(0,x-2)$ is a tent supported on $[0,2]$ with peak 1. Use shifted tents to interpolate $f$ at the integer points with values $f(1)=1$, $f(2)=4$, and evaluate the interpolant at $x=1.5$. How does the error compare with $x^2$?`,
        hint: "Check $T$ at $x=0,1,2$ and its slopes on each interval. A tent centered at $k$ is $T(x-k+1)$.",
        answer: [
          String.raw`For $x\le0$ all hinges are 0. On $[0,1]$: $T=x$ (slope 1). On $[1,2]$: $T=x-2(x-1)=2-x$ (slope $-1$). For $x\ge2$: $x-2(x-1)+(x-2)=0$. Values: $T(-1)=0$, $T(0)=0$, $T(0.5)=0.5$, $T(1)=1$, $T(1.5)=0.5$, $T(2)=0$, $T(3)=0$.`,
          String.raw`A tent centered at $k$ with half-width 1 is $T(x-k+1)$. It equals 1 at $k$ and 0 at $k\pm1$, so $\sum_kf(k)\,T(x-k+1)$ is the piecewise linear interpolant with knots at integers.`,
          String.raw`At $x=1.5$: only the tents centered at 1 and 2 are nonzero, each with value $0.5$. Interpolant $=1\times0.5+4\times0.5=2.5$, while $f(1.5)=1.5^2=2.25$.`,
          "The error $0.25=h^2/4$ with $h=1$, matching the chord bound for $x^2$. Each tent costs 3 hinge units (shared across neighbors, one hinge per knot suffices), which is the construction behind the universal approximation intuition."
        ]
      },
      {
        tag: "Real world · forecasting and control",
        title: "ReLU networks extrapolate linearly outside their training range",
        question: String.raw`A ReLU model is trained to represent $\sin(2\pi x)$ on $[0,1]$ and it matches the 8-segment linear interpolant. What is the in-range maximum error, and what does it predict at $x=1.5$? How should a deployed forecasting or control model handle inputs outside the training range?`,
        hint: "Beyond the last knot, a ReLU network continues along the last linear piece. Find that slope from the last two knots.",
        answer: [
          String.raw`Knots at $0,0.125,\dots,1$. In range, the interpolation error of an 8-piece interpolant of $\sin(2\pi x)$ is at most about $0.070$.`,
          String.raw`The last piece runs from $x=0.875$ (value $-0.7071$) to $x=1$ (value 0), slope $0.7071/0.125=5.657$. Beyond $x=1$ the network is exactly linear (ReLU hinges stop changing), so at $x=1.5$ the prediction is $0+5.657\times0.5=2.83$, while the true value is 0. The error is almost three times the amplitude of the signal and grows linearly with the distance.`,
          "This holds generally: a ReLU network is piecewise linear and is exactly linear along any ray far enough out, so extrapolation errors are unbounded and extrapolated values can be large. The universal approximation theorem covers only compact domains.",
          "Mitigation: detect out-of-distribution inputs (range checks, density estimates) and fall back to a safe baseline; clip inputs or outputs to physical limits; use features that encode known structure (periodic features for seasonality); or use architectures with the right asymptotics (saturating or periodic activations) when the behavior is known."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Depth can save exponentially many units",
        question: String.raw`Let $T(x)=2\min(x,1-x)$ on $[0,1]$ (a tent) and let $T^{(k)}$ be its $k$-fold composition. Show that $T$ can be computed with 2 ReLU units, that $T^{(k)}$ has $2^k$ linear pieces, and compare the number of units needed by a depth-$k$ network and by a one-hidden-layer network for $k=10$.`,
        hint: "A one-hidden-layer ReLU network on a line with $m$ units has at most $m+1$ linear pieces, since each unit contributes at most one breakpoint.",
        answer: [
          String.raw`On $[0,1]$: $T(x)=2\,\text{ReLU}(x)-4\,\text{ReLU}(x-\tfrac12)$. Check: for $x\le\tfrac12$ it is $2x$, and at $x=1$ it is $2-2=0$. So one tent layer needs 2 hidden units.`,
          String.raw`$T$ maps $[0,\tfrac12]$ and $[\tfrac12,1]$ each linearly onto $[0,1]$. Composing, $T^{(k)}$ applies $T^{(k-1)}$ on each half, so the number of pieces doubles with each layer. Counting breakpoints numerically for $k=1,2,3,4,5$ gives $2,4,8,16,32$ pieces.`,
          "A depth-$k$ network stacks $k$ tent layers: $2k$ units. For $k=10$ that is 20 units for $1024$ linear pieces.",
          String.raw`A one-hidden-layer network needs $m+1\ge1024$, hence $m\ge1023$ units, about 51 times more. In general the saving is exponential in depth for this family (a theorem in the depth-separation literature).`,
          "Caveats: this function is a worst case built to oscillate, the argument is one-dimensional, and many natural targets do not benefit this much. The lesson is that width-only approximation results say nothing about efficiency."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Why the activation must not be a polynomial",
        question: String.raw`Take a one-hidden-layer network with the activation $\phi(z)=z^2$. What functions of $x\in\mathbb R$ can it represent, and what is the best uniform error for approximating $x^3$ on $[-1,1]$, however wide the network is? What does this say about the universal approximation theorem?`,
        hint: "Expand $(w_kx+b_k)^2$. Then use the Chebyshev polynomial $T_3(x)=4x^3-3x$.",
        answer: [
          "Each unit gives $c_k(w_kx+b_k)^2$, a quadratic in $x$. Any sum of quadratics is a quadratic, so the network can only represent polynomials of degree at most 2, however many units it has.",
          String.raw`Best approximation of $x^3$ by quadratics on $[-1,1]$: $x^3=\tfrac14T_3(x)+\tfrac34x$. The part $\tfrac34x$ is a quadratic, and the remainder $\tfrac14T_3$ has maximum magnitude $\tfrac14$, attained with alternating signs at four points ($x=\pm1,\pm\tfrac12$). By the Chebyshev equioscillation theorem this is the best possible, so the minimum uniform error is exactly $0.25$ (a linear-programming check gives the same: best fit $0.75x$).`,
          "So the width does not help at all: the error stays 0.25. The universal approximation theorem (Leshno, Lin, Pinkus, Schocken) requires an activation that is not a polynomial. Sigmoids, ReLU, tanh and GELU qualify; $z^2$ does not.",
          "With depth the story changes: composing squaring layers multiplies degrees (two layers give degree 4), so deep polynomial-activation networks can approximate. That is a reminder that approximation results are statements about particular architectures."
        ]
      }
    ]
  },
  "c:weight-initialisation-and-variance-propagation": {
    intro: "If every layer multiplies signal size by a large factor, deep networks can become unstable before training. Initialization sets the scale of random weights so typical signals stay usable. Fan-in is the number of inputs entering a unit. Under simplifying independence and zero-mean assumptions, fan-in times weight variance controls the preactivation variance.",
    formula: String.raw`\operatorname{Var}(z)\approx n_{\mathrm{in}}\operatorname{Var}(w)\operatorname{Var}(x),\qquad \operatorname{Var}(w)_{\mathrm{He}}\approx\frac{2}{n_{\mathrm{in}}}`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Derive He initialization and watch a 50-layer ReLU network with and without it",
        problem: String.raw`Interviewer: "A 50-layer ReLU MLP of width 512 has i.i.d. zero-mean weights. Derive the weight variance that keeps the second moment of the pre-activations constant across layers. Then predict how the signal behaves with $\text{Var}(w)=1/n$ (LeCun/Xavier-style) and check by simulation."`,
        steps: [
          String.raw`Let $z=\sum_{i=1}^{n}w_ix_i$ with $w_i$ independent of $x_i$, zero mean. Then $E[z]=0$ and $\text{Var}(z)=n\,\text{Var}(w)\,E[x^2]$. Note the second moment $E[x^2]$, not the variance: after a ReLU the activations have a nonzero mean.`,
          String.raw`For a ReLU, $x=\max(0,z)$ with $z$ symmetric about 0, so exactly half of the mass is zero and $E[x^2]=\tfrac12E[z^2]=\tfrac12\text{Var}(z)$.`,
          String.raw`Writing $q_\ell=E[z_\ell^2]$, the recursion is $q_{\ell+1}=\tfrac12\,n\,\text{Var}(w)\,q_\ell=\gamma\,q_\ell$ with $\gamma=n\text{Var}(w)/2$. Stability needs $\gamma=1$, so $$\text{Var}(w)=\frac{2}{n_{\text{in}}}\quad(\text{He}).$$`,
          String.raw`With $\text{Var}(w)=1/n$ the factor is $\gamma=\tfrac12$ per layer. After 50 layers the second moment shrinks by $2^{-49}\approx1.8\times10^{-15}$, so activations shrink by a factor of about $2.4\times10^{7}$ in magnitude. In an 8-seed simulation (width 512) the geometric-mean second moment at layer 50 was $1.3\times10^{-15}$, matching.`,
          "With He the simulated second moment is $2.00$ at layer 1 and $1.5$ at layer 50 (individual seeds ranged from 0.63 to 3.8). It is not exactly constant because a finite width adds random drift, but it stays within a small factor of 2, while the LeCun-scaled network has lost 15 orders of magnitude."
        ],
        result: String.raw`He initialization $\text{Var}(w)=2/n_{\text{in}}$ keeps $E[z^2]$ constant through ReLU layers; the factor 2 compensates for the half of the second moment removed by the ReLU. With $1/n$ the signal decays as $2^{-L}$. Always derive initialization from the activation function and the layer fan-in rather than copying a constant.`
      },
      {
        tag: "Real world · transformer pretraining",
        title: "Scale residual projections by 1/sqrt(2N) in a GPT-style model",
        problem: "A GPT-style model has $N=12$ blocks, each adding two residual branches (attention and MLP) to the residual stream. Each branch output has variance about 1 at initialization. How large is the stream's variance at the output of the last block without any scaling, and what rescaling of the output projections keeps it bounded? What are the numbers for $N=48$ and a base weight std of 0.02?",
        steps: [
          String.raw`The stream is $x_{\text{out}}=x_0+\sum_{j=1}^{2N}f_j$. If branch outputs are roughly independent with zero mean, variances add: $\text{Var}=\text{Var}(x_0)+\sum_j\text{Var}(f_j)=1+2N\cdot1$.`,
          "For $N=12$ that is $25$ (std 5). Simulation of 24 independent unit-variance branches added to a unit-variance stream gives $24.9$, matching. The variance grows linearly with depth, so the last layers see inputs much larger than the first.",
          String.raw`Scale each branch's output projection by $1/\sqrt{2N}$. This multiplies each branch's variance by $1/(2N)$, so the total is $1+2N/(2N)=2$. The simulation returns $1.999$. The stream variance is now independent of depth.`,
          String.raw`Applied to the weights: a base std of 0.02 becomes $0.02/\sqrt{2N}$: for $N=12$, $0.02/\sqrt{24}=0.00408$; for $N=48$, $0.02/\sqrt{96}=0.00204$. Without scaling, $N=48$ would have stream variance $97$ and std $9.85$.`,
          "The assumption is independence. If branches were perfectly correlated the standard deviations would add instead, giving variance $(2N+1)^2$; so the scaling is a first-order fix and is combined with pre-layer-norm, which normalizes the input to every branch."
        ],
        result: String.raw`Without scaling the residual stream variance is $1+2N$ (25 for 12 blocks, 97 for 48); scaling the output projections by $1/\sqrt{2N}$ pins it near 2. This is the GPT-2 style initialization trick, and it matters more as depth grows because the number of additions grows linearly.`
      }
    ],
    takeaway: "The half-factor concerns the second moment, not exact post-ReLU variance. Real networks violate the simplifying assumptions; check activation and gradient scales in practice.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Xavier versus He for a 784 to 256 layer",
        question: "A dense layer maps 784 inputs to 256 outputs. Derive the Xavier variance, then give the weight variance and standard deviation for Xavier, He (fan-in) and LeCun, and the half-width of the uniform Xavier distribution. Which should a ReLU layer use and why?",
        hint: String.raw`Forward variance preservation needs $n_{\text{in}}\text{Var}(w)=1$, backward needs $n_{\text{out}}\text{Var}(w)=1$. A uniform distribution on $[-a,a]$ has variance $a^2/3$.`,
        answer: [
          String.raw`Forward pass: $\text{Var}(z)=n_{\text{in}}\text{Var}(w)\text{Var}(x)$, so $\text{Var}(w)=1/n_{\text{in}}$ keeps it constant. Backward: the gradient to the inputs sums over $n_{\text{out}}$ terms, so we need $\text{Var}(w)=1/n_{\text{out}}$. Xavier compromises with the harmonic mean $\text{Var}(w)=2/(n_{\text{in}}+n_{\text{out}})$.`,
          String.raw`Xavier: $2/1040=0.00192$, std $0.0439$; uniform half-width $a=\sqrt{3\text{Var}}=\sqrt{6/1040}=0.0760$. He fan-in: $2/784=0.00255$, std $0.0505$. LeCun: $1/784=0.00128$, std $0.0357$.`,
          String.raw`The ReLU layer should use He: the derivation of Xavier assumed a linear (or symmetric, $\tanh$-like) activation, but a ReLU halves the second moment, so the layer needs the extra factor 2. Using Xavier with ReLU gives $\gamma\approx0.5$ per layer (about $0.5^{L}$ decay).`,
          String.raw`Trap: confusing the standard deviation with the uniform half-width. The PyTorch Xavier-uniform bound is $\sqrt{6/(n_{\text{in}}+n_{\text{out}})}$, not the std. Also check whether the framework's "fan" for a convolution includes the kernel area (it does: fan-in $=C_{\text{in}}k_hk_w$).`
        ]
      },
      {
        tag: "Real world · LLM pretraining",
        title: "What loss should a freshly initialized language model show?",
        question: "A GPT-style model has vocabulary $V=50{,}257$, hidden size $d=768$ and tied embeddings initialized with std 0.02. The final hidden vector after layer norm has unit variance per coordinate. Estimate the std of the initial logits and the expected initial cross-entropy. Why is this a useful sanity check?",
        hint: String.raw`A logit is a sum of $d$ products of independent terms. For Gaussian logits with variance $s^2$, $E[e^{z}]=e^{s^2/2}$ and the log-sum-exp is about $\ln V+s^2/2$.`,
        answer: [
          String.raw`Each logit is $h^{\mathsf T}e_v$ with $h$ having unit variance per coordinate and $e_v\sim\mathcal N(0,0.02^2I)$, so $\text{Var}=d\times0.02^2=768\times0.0004=0.307$ and the std is $0.554$.`,
          String.raw`For a random label $y$, $E[\ell]=E[\text{LSE}(z)]-E[z_y]\approx\ln V+s^2/2-0=\ln50257+0.154=10.825+0.154=10.98$. A simulation with random hidden vectors and fresh embedding draws gives $11.00\pm0.02$.`,
          String.raw`This should match what you see at step 0 of training. A value close to $\ln V=10.83$ confirms that the output layer starts near uniform and that the data pipeline is sane (right vocabulary size, targets in range, no leakage).`,
          String.raw`If the first loss is far larger, for example 30, then initial logits are too large (embedding scale too big, missing final norm, or a bug in tying) and the first updates will be dominated by correcting that. If it is far smaller than $\ln V$, check for leakage of the label into the input.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "How precise must the variance factor be at depth 100?",
        question: String.raw`A ReLU network has per-layer variance factor $\gamma=n\text{Var}(w)/2$. Compute $\gamma^{L}$ for $L=100$ and $\gamma=0.9$, 1.1 and 1.5. For what range of $\gamma$ does the signal stay within a factor of 10 up or down at $L=100$? At which depth does $\gamma=1.5$ overflow float16?`,
        hint: String.raw`Variance after $L$ layers is $\gamma^L q_0$. Solve $|L\ln\gamma|\le\ln10$.`,
        answer: [
          String.raw`$0.9^{100}=2.66\times10^{-5}$, $1.1^{100}=1.38\times10^{4}$ and $1.5^{100}=4.1\times10^{17}$. A 10 percent error in the weight variance changes the signal by 4 or 5 orders of magnitude at depth 100.`,
          String.raw`Staying within a factor 10: $|\ln\gamma|\le\ln10/100=0.0230$, so $\gamma\in[0.977,1.023]$: the variance must be right to about 2 percent per layer.`,
          String.raw`float16 maximum is 65504. For $\gamma=1.5$, $1.5^{L}>65504$ at $L>\ln65504/\ln1.5=27.4$, so activations of variance order $10^{4.8}$ already appear at layer 28 (in the second-moment units used here). For $\gamma=1.1$ the crossover is at layer 116. In bfloat16 the range is not the problem, but the signal still explodes in relative terms.`,
          "Practical consequence: exact initialization matters most for networks without normalization. Normalization layers and residual scaling make the recursion self-correcting by re-centering the scale at every layer, which is why modern deep networks tolerate imperfect initialization."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Why equal initial weights never break symmetry",
        question: "A network has 2 inputs, 2 ReLU hidden units with all hidden weights 0.5 and output weights 0.3. For the input $x=(1,2)$ and target $y=1$ with squared error, compute the gradients. What happens over training, and what happens with all-zero initialization?",
        hint: "Compute the pre-activations and note that both hidden units are identical, so they receive identical gradients.",
        answer: [
          String.raw`Pre-activations $z=(0.5+1,\;0.5+1)=(1.5,1.5)$, activations $(1.5,1.5)$, output $0.3\times1.5\times2=0.9$, error $0.9-1=-0.1$ (loss $0.005$).`,
          String.raw`Output-weight gradient: $\partial L/\partial v_j=(-0.1)h_j=(-0.15,-0.15)$, identical for both units. Hidden-weight gradient for each unit: $(-0.1)\,v_j\,\mathbb 1[z_j>0]\,x=(-0.03,\,-0.06)$, again identical.`,
          "Identical gradients keep the two units identical after every step, so they remain copies forever. The network of width 2 behaves like width 1, and the same argument applies to any hidden layer with identical rows. Randomness in the initial weights breaks the symmetry.",
          String.raw`With all-zero weights it is worse for ReLU: $z=0$ gives $h=0$, so the output-weight gradient is 0, and the hidden gradient is multiplied by $\mathbb 1[z>0]=0$ and by $v=0$: no gradient at all and nothing ever changes (biases of output aside). Symmetric initialization is therefore a bug even when the scale looks harmless; zero is acceptable only for biases and specific designs (such as the LoRA B matrix).`
        ]
      }
    ]
  },
  "c:vanishing-and-exploding-gradients": {
    intro: "Backpropagation multiplies derivatives along a path through layers or time steps. Many factors with magnitude below one can make the signal nearly zero, so early layers learn slowly. Many factors above one can make it huge, causing unstable updates.",
    formula: String.raw`\frac{\partial L}{\partial x_0}=\frac{\partial L}{\partial x_T}\prod_{t=1}^{T}\frac{\partial x_t}{\partial x_{t-1}}\quad\text{for a scalar chain}`,
    visual: {kind:"plot",x:"number of factors",y:"gradient multiplier",series:[{label:"Each factor 0.7",points:[[0,1],[2,0.49],[4,0.2401],[6,0.11765],[8,0.05765],[10,0.02825]]},{label:"Each factor 1.2",points:[[0,1],[2,1.44],[4,2.0736],[6,2.986],[8,4.3],[10,6.192]]}],caption:"After ten multiplications, small differences in each local factor have compounded into very different gradient sizes."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Spectral radius below 1 does not stop a transient explosion",
        problem: String.raw`A linear recurrent network $h_t=Wh_{t-1}$ has $W=\begin{pmatrix}0.9&5\\0&0.9\end{pmatrix}$. Both eigenvalues are 0.9, so a colleague says gradients must vanish. Compute $\|W^k\|_2$ for several $k$, explain what happens, and say what it means for training RNNs and for initialization.`,
        steps: [
          String.raw`For a linear recurrence, $\partial h_T/\partial h_0=W^T$. Two bounds apply: $\rho(W)^T\le\|W^T\|\le\|W\|^T$. Here $\rho=0.9$ and $\|W\|_2=5.16$, so the bounds are $0.9^T$ and $5.16^T$, far apart.`,
          String.raw`Compute exactly: $W=0.9I+5N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$, so $W^k=\begin{pmatrix}0.9^k&5k\,0.9^{k-1}\\0&0.9^k\end{pmatrix}$. The off-diagonal entry $5k\,0.9^{k-1}$ is maximized at $k=1/\ln(1/0.9)\approx9.5$, where it is about $19.4$.`,
          String.raw`Numerical values of $\|W^k\|_2$: $k=10$: $19.4$; $k=30$: $7.07$; $k=60$: $0.60$. The gradient norm is amplified by $19\times$ within 10 steps, and only later does the $0.9^k$ factor win and drive it to 0 (like $k\,0.9^{k}$).`,
          String.raw`Reason: $W$ is non-normal (eigenvectors are not orthogonal), so the eigenvalues describe only the long-time behavior. The transient is governed by $\|W\|$ and the pseudospectrum, not by $\rho(W)$. For a symmetric or orthogonal $W$ (normal matrices) the norm of $W^k$ equals $\rho^k$ exactly and there is no transient.`,
          String.raw`Consequences: (1) checking eigenvalues of the recurrent matrix is not enough to certify stable gradients; (2) gradient clipping is a safeguard for transient spikes; (3) orthogonal or unitary recurrent initializations have singular values exactly 1, so $\|W^k\|=1$ for all $k$.`
        ],
        result: String.raw`Although $\rho(W)=0.9<1$, $\|W^k\|_2$ rises to about 19 near $k\approx10$ before decaying. Asymptotic stability (spectral radius) and transient behavior (norm) are different, so use orthogonal-style initialization and clipping, and examine singular values, not just eigenvalues, of recurrent weights.`
      },
      {
        tag: "Real world · LLM training",
        title: "Global-norm clipping on a loss spike, and what it does to Adam",
        problem: String.raw`During LLM training a step produces per-block gradient norms $(3,\,4,\,12)$ while the usual global gradient norm is about 0.5. The clipping threshold is 1.0. Compute the global norm, the clipped norms and the scale factor. Then estimate the effect of the spike on an Adam update with and without clipping ($\beta_1=0.9$, $\beta_2=0.999$).`,
        steps: [
          String.raw`Global norm $\|g\|=\sqrt{3^2+4^2+12^2}=\sqrt{169}=13$, which is 26 times the typical 0.5. Clipping multiplies every gradient by $\min(1,c/\|g\|)=1/13=0.0769$.`,
          String.raw`Clipped block norms: $(0.231,\,0.308,\,0.923)$, with global norm exactly 1. The direction of the gradient is unchanged; only the length is limited. Clipping must come after unscaling in mixed precision, otherwise the threshold is compared with a scaled number.`,
          String.raw`Adam without clipping (assume the previous $m$ and $\sqrt v$ were at the typical scale $g_0$ and the spike is $26g_0$ in the same direction): $m=0.9g_0+0.1\times26g_0=3.5g_0$ and $v=0.999g_0^2+0.001\times676g_0^2=1.675g_0^2$. The update is $m/\sqrt v=3.5/1.294=2.7$ times a normal step, and $v$ stays inflated by 1.7 for about $1/(1-\beta_2)=1000$ steps, damping later updates by about 23 percent.`,
          "With clipping to norm 1 the spike becomes $2g_0$ (since $1/0.5$): $m=0.9g_0+0.2g_0=1.1g_0$, $v=0.999g_0^2+0.004g_0^2=1.003g_0^2$, so the update is $1.1/1.0015=1.10$ times a normal step, and $v$ is barely changed.",
          "Caveats: clipping addresses exploding spikes only. It shrinks gradients and cannot fix vanishing gradients in early layers (a clipped step makes them smaller). If clipping fires on a large fraction of steps, the threshold is too low or the learning rate too high, and that is itself a signal to investigate."
        ],
        result: "Global norm 13 is clipped by a factor $1/13$ to $(0.23,0.31,0.92)$. Without clipping, the spike would cause a step about 2.7 times normal size and leave Adam's second moment inflated for roughly 1,000 steps; with clipping the step is about 1.1 times normal. Log the pre-clipping norm, since it is the early-warning signal."
      }
    ],
    takeaway: "Clipping can limit the size of an exploding gradient but cannot restore a vanished one. Initialization, normalization, residual paths and activation choices address different causes.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Saturation versus depth in a tanh network",
        question: String.raw`In a 20-layer tanh network each layer multiplies the gradient by $w\,(1-\tanh^2 z)$. Take $w=1$ and pre-activation $z=1.5$ at every layer. What is the gradient factor after 20 layers? Compare with sigmoid at its best case and with $z=0$, and say what the real cause of vanishing is.`,
        hint: String.raw`Compute $1-\tanh^2(1.5)$ and raise it to the 20th power.`,
        answer: [
          String.raw`$\tanh1.5=0.9051$, so the local derivative is $1-0.8193=0.1807$. After 20 layers: $0.1807^{20}=1.4\times10^{-15}$.`,
          String.raw`Sigmoid in its best case has derivative $1/4$ per layer, giving $0.25^{20}=9.1\times10^{-13}$: better than saturated tanh by 3 orders of magnitude, but still hopeless.`,
          "At $z=0$ the tanh derivative is 1, so no shrinkage occurs: tanh is better behaved than sigmoid near zero, which is why centered activations and proper initialization worked before ReLU.",
          "The cause is not \"depth\" itself but a product of many factors below 1, here caused by saturation ($|z|$ large) and weight scales that are too small. Fixes address the factors: variance-preserving initialization (keep $z$ near the linear region), non-saturating activations, normalization, and residual paths that provide a factor close to 1."
        ]
      },
      {
        tag: "Real world · sequence modeling",
        title: "Forget-gate values decide how far an LSTM can remember",
        question: String.raw`In an LSTM the gradient flowing along the cell state over $T$ steps is multiplied by the forget gates, roughly $f^{T}$ for a constant gate value $f$. Compute $f^{100}$ and the half-life for $f=0.95$, $0.99$, $0.999$, and for $f=\sigma(1)$ and $\sigma(2)$. How should you initialize the forget bias for a task that needs dependencies of about 500 steps?`,
        hint: String.raw`Half-life $=\ln0.5/\ln f$. A gate $f=\sigma(b)$ with bias $b$ and zero other input is $1/(1+e^{-b})$.`,
        answer: [
          "$0.95^{100}=0.0059$ (half-life 13.5 steps); $0.99^{100}=0.366$ (half-life 69); $0.999^{100}=0.905$ (half-life 693).",
          String.raw`$\sigma(1)=0.731$: $0.731^{100}=2.5\times10^{-14}$, half-life 2.2 steps. $\sigma(2)=0.881$: $0.881^{100}=3.1\times10^{-6}$, half-life 5.5 steps. The common "forget bias = 1" initialization is therefore fine for short context but far too forgetful for long range.`,
          String.raw`The memory scale is about $1/(1-f)$ steps. For dependencies of 500 steps we want $1-f\approx1/500=0.002$, so $f\approx0.998$ and the bias $b=\ln\frac{f}{1-f}=\ln499=6.2$. Chrono initialization draws biases so that gates span time scales up to the sequence length.`,
          "The gate is not constant in practice, and gradients also flow through other paths, so $f^T$ is only an estimate. Still, it shows why gated cells with initial gates near 1 (the same idea as an identity shortcut in a residual network) train on long sequences while plain RNNs do not."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Variance-preserving initialization still gives log-normal gradients",
        question: String.raw`Let $W$ be $n\times n$ with i.i.d. $\mathcal N(0,1/n)$ entries, so $E\|Wv\|^2=\|v\|^2$ for any vector $v$. For a product of $L$ independent such matrices applied to a unit vector, find the distribution of $\ln\|W_L\cdots W_1v\|$. Evaluate the mean and standard deviation for $(n,L)=(100,100)$ and $(20,100)$ and interpret.`,
        hint: String.raw`For a unit $v$, $\|Wv\|^2=\chi^2_n/n$. Use $E\ln\chi^2_n\approx\ln n-1/n$ and $\text{Var}(\ln\chi^2_n)\approx2/n$.`,
        answer: [
          String.raw`For one layer, $\ln\|Wv\|=\tfrac12\ln(\chi^2_n/n)$ has mean about $-1/(2n)$ and variance about $\tfrac14\cdot\tfrac2n=1/(2n)$. The rotation-invariance of Gaussian matrices makes layers independent, so the log-norms add.`,
          String.raw`Over $L$ layers: $\ln\|\cdot\|\approx\mathcal N\big(-L/(2n),\;L/(2n)\big)$. For $(100,100)$: mean $-0.5$, std $0.707$. Simulation: mean $-0.56$, std $0.69$. For $(20,100)$: mean $-2.5$, std $1.58$; simulation: $-2.55$ and $1.58$.`,
          String.raw`Interpretation: the second moment is exactly preserved ($E\|\cdot\|^2=1$), but the typical (median) norm is $e^{-L/(2n)}$: $0.61$ for $(100,100)$ and $0.08$ for $(20,100)$. The spread grows as $\sqrt{L/n}$, so one standard deviation range for $(100,100)$ is $0.30$ to $1.23$, and for $(20,100)$ it is $0.017$ to $0.4$.`,
          "The trap is to believe \"variance is preserved on average, so we are fine\". Gradients are heavy-tailed, so a few directions blow up while most shrink. The depth-to-width ratio $L/n$ controls the problem, which is one reason very deep and narrow plain networks are hard to train."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Adam rescues small gradients, until epsilon takes over",
        question: String.raw`Early layers have gradient entries around $10^{-9}$, $10^{-8}$ and $10^{-7}$ while later layers have $10^{-2}$. With Adam ($\varepsilon=10^{-8}$) and steady gradients, compare the effective step $g/(\sqrt v+\varepsilon)$ for each, and say whether global-norm clipping helps vanishing gradients.`,
        hint: String.raw`In steady state $\sqrt v\approx|g|$, so the step is $g/(|g|+\varepsilon)$ times the learning rate in sign units.`,
        answer: [
          String.raw`For $|g|=10^{-2}$ the factor is $10^{-2}/(10^{-2}+10^{-8})\approx1$: a full step of size $\approx\eta$.`,
          String.raw`For $|g|=10^{-7}$: $0.909$. For $10^{-8}$: $0.5$. For $10^{-9}$: $0.0909$. Until the gradient falls to the size of $\varepsilon$, Adam normalizes it and the step is about $\eta$ regardless of how small the gradient is. This is why Adam tolerates vanishing gradients far better than SGD, where the step is proportional to $g$.`,
          String.raw`Below $\varepsilon$ the step shrinks linearly again (about $\eta|g|/\varepsilon$), so gradients near $10^{-10}$ or smaller are effectively frozen. In half precision they may also be exactly 0, which is why $\varepsilon$ and storage precision interact.`,
          "Global-norm clipping only shrinks gradients when the total norm is large, so it cannot raise a small early-layer gradient, and it does nothing on steps where the norm is already below the threshold. Diagnose vanishing with per-layer gradient norms, and fix the cause: initialization, residual connections, normalization, or activation choice."
        ]
      }
    ]
  },
  "c:normalisation-layers-batch-norm-and-layer-norm": {
    intro: "Normalization subtracts a mean and divides by a scale, then can learn a new gain and bias. Batch norm in a matrix of examples normalizes each feature using statistics across examples. Layer norm normalizes selected feature dimensions inside each example or token.",
    formula: String.raw`\widehat x=\frac{x-\mu}{\sqrt{\sigma^2+\varepsilon}},\qquad y=\gamma\widehat x+\beta`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "LayerNorm forward and backward on a 4-dimensional vector",
        problem: String.raw`Take a token vector $x=(1,2,3,6)$ and apply LayerNorm with $\gamma=1$, $\beta=0$ and $\varepsilon\to0$. Compute the output. Then, for the upstream gradient $g=(1,0,0,0)$, compute $\partial L/\partial x$ and check two properties the gradient must satisfy. Explain why those properties hold.`,
        steps: [
          String.raw`Statistics over the feature axis of this single token: $\mu=(1+2+3+6)/4=3$, $\sigma^2=\big((-2)^2+(-1)^2+0^2+3^2\big)/4=14/4=3.5$, $\sigma=1.8708$. Note the biased (divide by $n$) variance, which is what LayerNorm uses.`,
          String.raw`Output $\hat x=(x-\mu)/\sigma=(-1.069,\,-0.535,\,0,\,1.604)$. Check: mean 0, and variance $(1.143+0.286+0+2.571)/4=1.0$.`,
          String.raw`Backward formula (with $\gamma=1$): $$\frac{\partial L}{\partial x}=\frac1\sigma\Big(g-\overline g-\hat x\,\overline{g\hat x}\Big),$$ where overlines are means over the 4 features. Here $\overline g=0.25$ and $\overline{g\hat x}=-1.069/4=-0.2673$.`,
          String.raw`Compute the bracket: $g-0.25=(0.75,-0.25,-0.25,-0.25)$, and $-\hat x\cdot(-0.2673)=+0.2673\,\hat x=(-0.2857,-0.1429,0,0.4287)$. Sum: $(0.4643,-0.3929,-0.25,0.1787)$. Divide by $\sigma=1.8708$: $\partial L/\partial x=(0.2482,\,-0.2100,\,-0.1336,\,0.0955)$.`,
          String.raw`Checks. Sum of the gradient entries: $0.2482-0.2100-0.1336+0.0955=0.0001\approx0$ (rounding), because adding a constant to all of $x$ does not change the output. Dot product with $\hat x$: $-0.2653+0.1124+0+0.1532\approx0$, because scaling $x$ also does not change $\hat x$. The gradient is projected onto the subspace orthogonal to $\mathbf 1$ and $\hat x$, and rescaled by $1/\sigma$.`
        ],
        result: String.raw`LayerNorm maps $(1,2,3,6)$ to $(-1.069,-0.535,0,1.604)$ and the gradient $(1,0,0,0)$ to $(0.248,-0.210,-0.134,0.096)$, which sums to 0 and is orthogonal to $\hat x$. These two invariances (shift and scale of the input) are the reason a normalized layer is insensitive to the scale of the previous layer's weights.`
      },
      {
        tag: "Real world · model deployment",
        title: "Fold a BatchNorm layer into the preceding convolution for inference",
        problem: String.raw`A trained network has a convolution (here shown as a single weight $w=0.5$ and bias $0.1$) followed by BatchNorm with running mean $\mu=0.3$, running variance $\sigma^2=0.25$, $\varepsilon=10^{-5}$, $\gamma=2$, $\beta=-1$. Derive the fused weight and bias and verify on the input $x=0.7$. Why does this fusion apply to BatchNorm at inference but not to LayerNorm?`,
        steps: [
          String.raw`At inference BatchNorm uses fixed running statistics, so it is a per-channel affine map: $y=\gamma\dfrac{z-\mu}{\sqrt{\sigma^2+\varepsilon}}+\beta$ with $z=wx+b$ the convolution output.`,
          String.raw`Scale factor $s=\gamma/\sqrt{\sigma^2+\varepsilon}=2/\sqrt{0.25001}=3.99992$. Then $y=s(wx+b-\mu)+\beta$.`,
          String.raw`Fuse: $w'=s\,w=3.99992\times0.5=1.99996$ and $b'=s(b-\mu)+\beta=3.99992\times(0.1-0.3)-1=-1.79998$. In a real convolution this scales each output filter by its channel's $s_c$.`,
          String.raw`Verify at $x=0.7$: unfused: $z=0.5\times0.7+0.1=0.45$, then $y=3.99992\times(0.45-0.3)-1=-0.40001$. Fused: $1.99996\times0.7-1.79998=-0.40001$. Identical (to rounding).`,
          String.raw`Why this works: after fusion there is one layer, removing a memory-bound elementwise pass per convolution and typically giving a double-digit percent speedup for ResNet-style models. It does not apply to LayerNorm or RMSNorm because their statistics depend on each input vector at inference time, so the operation is not a fixed affine map. Also keep $\varepsilon$ in the fold: ignoring it here would change the scale by $0.002$ percent, which can matter after quantization.`
        ],
        result: "The fused layer has weight $1.99996$ and bias $-1.79998$ and reproduces the output $-0.4000$ exactly. Folding is a free inference optimization for BatchNorm because its running statistics are constants, and it also simplifies quantization since only one layer's range has to be calibrated."
      }
    ],
    takeaway: "The reduction axes define the operation. Batch norm commonly uses running statistics at inference; layer norm keeps using the current input, not a stored population average.",
    practice: [
      {
        tag: "Interview · data science",
        title: "BatchNorm with batch size 2",
        question: String.raw`For one feature, a batch of two examples has values $a$ and $b$ with $a\ne b$. What does BatchNorm output for each example (ignoring $\varepsilon$ and with $\gamma=1,\beta=0$) and why is this a problem for very small batches? How does LayerNorm differ?`,
        hint: String.raw`The batch mean is $(a+b)/2$ and the biased variance is $\big((a-b)/2\big)^2$.`,
        answer: [
          String.raw`$\mu=(a+b)/2$, $\sigma^2=\big((a-\mu)^2+(b-\mu)^2\big)/2=((a-b)/2)^2$, so $\sigma=|a-b|/2$. Then $\hat a=(a-\mu)/\sigma=\text{sign}(a-b)$ and $\hat b=-\text{sign}(a-b)$: always $\pm1$.`,
          "So the output of that feature carries only one bit (which example is larger), however different the values are. The magnitude information is gone. With batch size 8 the estimates are better but still noisy, and the noise changes the output of every example depending on its batch companions.",
          "At inference, the running mean and variance gathered during training are used instead, which creates a train/test discrepancy when batch statistics were very noisy. Hence the usual advice: BatchNorm needs a reasonably large per-device batch (about 16 or more), or switch to GroupNorm or SyncBatchNorm.",
          "LayerNorm computes statistics over the features of a single example, so there is no dependence on the batch at all: the train and inference computations are identical and batch size 1 is fine. That is why it is the standard for transformers and for autoregressive decoding."
        ]
      },
      {
        tag: "Real world · detection and segmentation training",
        title: "Noise in batch statistics versus batch size",
        question: String.raw`For approximately Gaussian features, the relative standard deviation of the batch variance estimate is about $\sqrt{2/(B-1)}$. Compute it for $B=2,8,32,256$. A detection model must train with 2 images per GPU. What are your options and what are the trade-offs?`,
        hint: "The sample variance of $B$ Gaussian samples has relative variance $2/(B-1)$.",
        answer: [
          String.raw`$B=2$: $\sqrt{2/1}=1.414$ (141 percent noise); $B=8$: $0.535$; $B=32$: $0.254$; $B=256$: $0.0886$. The estimate of $\sigma$ itself has half those relative errors, still large at small $B$ (70 percent at $B=2$).`,
          String.raw`Note that convolutional BatchNorm averages over spatial positions as well as the batch, so the effective sample count is $B\times H\times W$ for each channel, and noise is lower than the formula suggests for large feature maps. The numbers above are the worst case for fully connected features.`,
          "Options for 2 images per GPU: SyncBatchNorm (pool statistics across GPUs, costing an all-reduce per layer), GroupNorm (statistics over groups of channels within one image, with no batch dependence, typically 32 groups), or frozen BatchNorm using ImageNet statistics, which is the common fine-tuning choice in detection.",
          "Trade-off: SyncBN keeps the BatchNorm behavior but adds communication; GroupNorm is batch independent but slightly weaker than BatchNorm at large batch and loses fusion at inference; freezing is cheap and stable but cannot adapt to a very different domain."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "RMSNorm versus LayerNorm, parameters and cost",
        question: String.raw`For $x=(1,2,3,6)$ compute RMSNorm output (with $\gamma=1$). Then, for a 32-layer transformer with $d=4096$ and two norms per layer plus one final norm, count the norm parameters for RMSNorm and for LayerNorm. Why do many LLMs choose RMSNorm?`,
        hint: String.raw`$\text{RMS}(x)=\sqrt{\tfrac1n\sum x_i^2}$. LayerNorm has a gain and a bias per feature.`,
        answer: [
          String.raw`$\sum x_i^2=1+4+9+36=50$, $\text{RMS}=\sqrt{12.5}=3.5355$. Output: $x/\text{RMS}=(0.2828,\,0.5657,\,0.8485,\,1.6971)$. The mean is not subtracted, so the outputs are not centered: their mean is $0.8485$, versus 0 in LayerNorm.`,
          String.raw`Norm layers: $2\times32+1=65$. RMSNorm has only a gain: $65\times4096=266{,}240$ parameters. LayerNorm has a gain and a bias: $532{,}480$. Both are tiny relative to $6.7\times10^9$ total.`,
          "Savings are mostly compute: RMSNorm skips computing the mean and the subtraction, so one reduction instead of two and slightly fewer memory passes. Since normalization layers are memory-bound, that gives a few percent end-to-end speedup.",
          "Quality: empirically it matches LayerNorm for transformers, which suggests the re-scaling is what matters, not the re-centering. Trap: when inputs have a large common offset, RMSNorm does not remove it; it is the residual stream plus pre-norm structure that makes this acceptable in practice."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Scale invariance and the effective learning rate",
        question: String.raw`If a layer is followed by normalization, the loss is unchanged when its weights are multiplied by $c>0$. Use $f(w)=w_1/\|w\|$ at $w=(3,4)$ as a toy: compute the gradient, show it is orthogonal to $w$, compute its norm at $w$ and at $2w$, and show how gradient descent changes $\|w\|^2$ for $\eta=0.1$. What does this imply for weight decay?`,
        hint: String.raw`$\nabla f=\dfrac1{\|w\|}\Big(e_1-f\,\dfrac{w}{\|w\|}\Big)$.`,
        answer: [
          String.raw`At $w=(3,4)$: $\|w\|=5$, $f=0.6$, $\nabla f=\tfrac15\big((1,0)-0.6\,(0.6,0.8)\big)=\tfrac15(0.64,-0.48)=(0.128,-0.096)$. Dot with $w$: $0.384-0.384=0$. Orthogonal, as it must be, since $f$ does not change along the radial direction.`,
          String.raw`$\|\nabla f\|=0.16$. At $2w$ the function value is unchanged but the gradient halves: $\|\nabla f(2w)\|=0.08$. In general $\|\nabla f(cw)\|=\|\nabla f(w)\|/c$.`,
          String.raw`A gradient step is tangent, so the squared norm grows by Pythagoras: $\|w-\eta g\|^2=\|w\|^2+\eta^2\|g\|^2=25+0.01\times0.0256=25.000256$. Weights can only grow under plain gradient descent, and the growing norm shrinks gradients, which lowers the effective learning rate $\eta/\|w\|^2$ over time (automatic annealing).`,
          "Weight decay then does not act as a regularizer of the function (the function ignores scale). It controls the equilibrium norm and hence the effective learning rate, which is why its tuning interacts with the learning rate and why the effect differs between layers with and without normalization."
        ]
      }
    ]
  },
  "c:residual-connections-as-gradient-highways": {
    intro: "A residual block adds its input to the result of a transformation. Instead of learning the full next representation from scratch, the branch can learn a correction. The shortcut also gives gradients a direct path around the branch.",
    formula: String.raw`y=x+F(x),\qquad \frac{\partial y}{\partial x}=I+J_F(x)`,
    visual: {kind:"flow",steps:["Keep an identity copy of the input","Compute the residual branch $F(x)$","Add the two paths"],caption:"The addition gives the derivative an identity term even when the branch derivative is small."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Why the product of (I + J) does not vanish: expansion and the path view",
        problem: String.raw`A residual network computes $x_{\ell+1}=x_\ell+f_\ell(x_\ell)$ with Jacobian $J_\ell=\partial f_\ell/\partial x_\ell$. Compare the end-to-end Jacobian of 50 layers with and without the skip, assuming each $\|J_\ell\|\approx0.01$ (a small residual branch). Then explain the "ensemble of paths" interpretation and count the paths.`,
        steps: [
          String.raw`Plain network: the Jacobian is $\prod_\ell J_\ell$, with norm at most $0.01^{50}=10^{-100}$, a complete vanishing.`,
          String.raw`Residual network: $\dfrac{\partial x_{L}}{\partial x_0}=\prod_{\ell}(I+J_\ell)$. Expand: $I+\sum_\ell J_\ell+\sum_{\ell<m}J_mJ_\ell+\dots$ The identity term gives a direct path that passes the gradient unchanged.`,
          String.raw`Norm bounds: $\|\prod(I+J_\ell)\|\le\prod(1+\|J_\ell\|)=1.01^{50}=1.645$ and the smallest singular value is at least $\prod(1-\|J_\ell\|)=0.99^{50}=0.605$. So the end-to-end Jacobian stays between roughly 0.6 and 1.65, with no vanishing and no explosion as long as the branches are small. If $\|J\|=0.5$ the upper bound becomes $1.5^{50}$, so branches must be kept small (this is what residual scaling at initialization does).`,
          String.raw`Path view: each of the $L=50$ blocks is either taken or skipped, so there are $2^{50}=1.13\times10^{15}$ paths from input to output. A path through $k$ blocks has weight $\approx0.01^k$. The number of paths with $k$ blocks is $\binom{50}{k}$ (for example $\binom{50}{25}=1.26\times10^{14}$), but those are weighted by $0.01^{25}$, so the total is dominated by the short paths: weight $1$ for $k=0$, about $0.5$ for $k=1$, and about $0.12$ for $k=2$.`,
          "Evidence from the literature: deleting a single block from a trained ResNet barely changes accuracy, unlike deleting a layer from a plain network, consistent with the ensemble-of-shallow-paths view. The effective depth is much smaller than 50."
        ],
        result: String.raw`The skip connection turns the Jacobian into $\prod(I+J_\ell)$, whose norm is about $1.01^{50}=1.65$ rather than $10^{-100}$. The network behaves like an ensemble of $2^{50}$ paths dominated by short ones, so gradient flows to early layers with almost no attenuation.`
      },
      {
        tag: "Real world · CNN architecture",
        title: "Bottleneck block parameters versus two 3x3 convolutions",
        problem: String.raw`A ResNet stage works on 256 channels. Compare the parameter count of a basic block (two $3\times3$ convolutions at 256 channels) with a bottleneck block ($1\times1$ down to 64, $3\times3$ at 64, $1\times1$ up to 256). Ignore biases and normalization. What does the saving buy, and what does the identity shortcut cost?`,
        steps: [
          String.raw`Basic block at 256 channels: each $3\times3$ convolution has $9\times256\times256=589{,}824$ weights, so two of them have $1{,}179{,}648$.`,
          String.raw`Bottleneck: $1\times1$ reduce $256\times64=16{,}384$; $3\times3$ at 64 channels $9\times64\times64=36{,}864$; $1\times1$ expand $64\times256=16{,}384$. Total $69{,}632$.`,
          String.raw`Ratio $1{,}179{,}648/69{,}632=16.9$ times fewer parameters (and the same factor in multiply-add operations per position, since each weight is used once per output position). The expensive $3\times3$ convolution runs in the cheap 64-channel space.`,
          "The saving is reinvested: with the same budget one can stack many more blocks or use wider feature maps, which is how ResNet-50/101/152 reach depth at manageable cost. This works because the residual form keeps depth trainable.",
          String.raw`Shortcut cost: an identity shortcut has no parameters and one elementwise addition per activation; the main caveat is that the stream width (256) must match the branch output. When the stream changes shape (for example $64\to128$ channels with stride 2) a $1\times1$ strided projection is used on the shortcut: $64\times128=8{,}192$ parameters, which is $3.57$ percent of the block's $229{,}376$.`
        ],
        result: "The bottleneck block uses 69,632 parameters versus 1,179,648 for the basic block, a 16.9-fold reduction, with identity shortcuts costing nothing and projection shortcuts about 4 percent. Residual design and bottlenecks together made 50-to-152-layer networks practical."
      }
    ],
    takeaway: "The identity term does not guarantee a fixed gradient magnitude. Branches can amplify or cancel the direct path. The tensors must match for addition, or the shortcut needs a projection.",
    practice: [
      {
        tag: "Interview · data science",
        title: "When is a residual block invertible?",
        question: String.raw`A block $x\mapsto x+f(x)$ has $f$ with Lipschitz constant $L_f<1$ (for example $\|J\|\le0.5$). Show it is invertible, describe how to invert it, and give the range of singular values of $I+J$ if $\|J\|\le0.5$. Why does this matter for normalizing flows?`,
        hint: String.raw`Solve $y=x+f(x)$ by fixed-point iteration $x\leftarrow y-f(x)$ and use the Banach fixed-point theorem. For singular values use $\|(I+J)v\|$ bounds.`,
        answer: [
          String.raw`The map $x\mapsto y-f(x)$ is a contraction with constant $L_f<1$, so for any $y$ the iteration $x_{k+1}=y-f(x_k)$ converges to a unique solution. Hence the block is a bijection.`,
          "Convergence is geometric: with $L_f=0.5$, the error halves each iteration, so about 20 iterations give $10^{-6}$ relative error.",
          String.raw`For singular values: $\|(I+J)v\|\ge\|v\|-\|Jv\|\ge0.5\|v\|$ and $\le1.5\|v\|$, so they lie in $[0.5,1.5]$ (random examples with $\|J\|=0.5$ gave $[0.81,1.44]$). Thus the Jacobian is well conditioned, with $\kappa\le3$ and $\log|\det|$ bounded.`,
          String.raw`This is the idea of invertible residual networks (i-ResNets): spectral normalization enforces $L_f<1$, the inverse is a fixed-point iteration, and the log-determinant needed for normalizing flows can be estimated from the power series for $\ln\det(I+J)$.`
        ]
      },
      {
        tag: "Real world · model design",
        title: "Cost of a projection shortcut when the shape changes",
        question: String.raw`The first block of a stage maps $64$ channels to $128$ with stride 2. The main branch uses two $3\times3$ convolutions ($64\to128$, then $128\to128$). Count the weights of the main branch and of a $1\times1$ stride-2 projection shortcut, and say what happens to the gradient path if the shortcut were omitted.`,
        hint: String.raw`A $k\times k$ convolution from $C_{\text{in}}$ to $C_{\text{out}}$ has $k^2C_{\text{in}}C_{\text{out}}$ weights.`,
        answer: [
          String.raw`First convolution: $9\times64\times128=73{,}728$. Second: $9\times128\times128=147{,}456$. Main branch: $221{,}184$.`,
          String.raw`Projection: $1\times1\times64\times128=8{,}192$, which is $3.7$ percent of the main branch ($3.57$ percent of the total $229{,}376$).`,
          String.raw`Without a shortcut, the first block of every stage would be a plain block in the gradient path, and the identity route would be broken at each of the 3 or 4 downsampling points. The projection is not an identity (its Jacobian is a learned $1\times1$ map), so the gradient is not exactly preserved there; the bound on norms now depends on that matrix, but it is a single well-conditioned layer rather than a deep product.`,
          String.raw`Design alternatives: use parameter-free shortcuts (stride-2 subsampling plus zero padding of channels), or a pooling-plus-$1\times1$ shortcut, which costs the same projection but gives smoother gradients. Ablations show projection shortcuts are slightly better than parameter-free ones, at a small cost.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Post-LN versus pre-LN: where does the identity path go?",
        question: String.raw`In a post-LN transformer the block is $x_{\ell+1}=\text{LN}(x_\ell+f(x_\ell))$; in pre-LN it is $x_{\ell+1}=x_\ell+f(\text{LN}(x_\ell))$. Explain why pre-LN trains stably without warmup at depth 24 or more and post-LN often does not. Give a quantitative toy argument for the gradient through 24 layers.`,
        hint: "In post-LN, the normalization sits on the identity path, so its Jacobian multiplies at every layer. In pre-LN, the identity path is untouched.",
        answer: [
          String.raw`Pre-LN: $\partial x_{\ell+1}/\partial x_\ell=I+\partial f(\text{LN}(x_\ell))/\partial x_\ell$. Its expansion contains a pure identity term, so the gradient to early layers contains the unmodified output gradient.`,
          String.raw`Post-LN: $\partial x_{\ell+1}/\partial x_\ell=J_{\text{LN}}\,(I+J_f)$. The LayerNorm Jacobian is a projection scaled by $1/\sigma$. If the pre-norm residual stream has std $\sigma>1$, for example the typical $\sqrt2$ after adding a branch, each layer shrinks the gradient by $\approx1/\sigma$ along the identity path.`,
          String.raw`Toy numbers: suppose the stream entering each norm has variance 2 (std $\sqrt2$, typical after adding a branch to a unit-variance stream). Then each LayerNorm Jacobian has spectral norm $1/\sqrt2$ and the identity path through 24 post-LN layers is scaled by $2^{-12}=2.4\times10^{-4}$. A simulation of the product of 24 such Jacobians (width 256, random inputs) gave spectral norms between $2.5\times10^{-4}$ and $3.0\times10^{-4}$, in line with this. In pre-LN the identity path contributes a factor exactly 1.`,
          "Consequence: post-LN's early-layer gradients are small relative to later layers, so it needs learning-rate warmup and careful initialization; pre-LN is stable but its final representations can be less expressive per layer (the residual stream grows with depth), which is why some recent models add a final norm or use \"sandwich\" and QK norms. The same logic explains the GPT-2 scaling of residual projections."
        ]
      }
    ]
  },
  "c:convolution-as-a-structured-linear-map": {
    intro: "A convolution layer slides a small filter across an input. Each output multiplies the local values by the same weights and adds them, so the operation is linear before any bias or activation. Deep learning libraries typically implement cross-correlation: the filter is not reversed.",
    formula: String.raw`y_i=\sum_{j=0}^{k-1} w_jx_{i+j}\quad\text{for stride 1 and no padding}`,
    visual: {kind:"flow",steps:["Select a local window","Multiply it by shared filter weights","Slide and repeat"],caption:"Each row of the equivalent matrix places the same weights at different input positions."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Write a 1-D convolution as a banded Toeplitz matrix and derive its backward pass",
        problem: "A 1-D convolution layer (cross-correlation, no padding, stride 1) has kernel $w=(1,0,-1)$ and input $x=(1,2,3,4,5)$. Write it as a matrix, compute the output, and compute the gradient with respect to the input for an upstream gradient $g=(1,0,0)$. Explain why the backward pass is a transposed convolution and why weights are shared.",
        steps: [
          String.raw`Output length $=5-3+1=3$ and $y_i=x_i\,w_0+x_{i+1}\,w_1+x_{i+2}\,w_2=x_i-x_{i+2}$. So $y=(1-3,\,2-4,\,3-5)=(-2,-2,-2)$, which is the discrete negative derivative at scale 2.`,
          String.raw`As a matrix: $$W=\begin{pmatrix}1&0&-1&0&0\\0&1&0&-1&0\\0&0&1&0&-1\end{pmatrix},$$ a $3\times5$ banded Toeplitz matrix: every row is the previous one shifted by one place. Only 3 distinct numbers appear, so there are 3 parameters instead of 15: that is weight sharing and sparsity.`,
          String.raw`Check: $Wx=(1-3,\,2-4,\,3-5)=(-2,-2,-2)$. Same answer as the sliding-window computation.`,
          String.raw`Backward: for $y=Wx$, $\partial L/\partial x=W^{\mathsf T}g$. With $g=(1,0,0)$ this is the first row of $W$ as a column: $(1,0,-1,0,0)$. So the gradient of $y_0$ is spread over the 3 inputs it used with the kernel's values. In general $W^{\mathsf T}$ is a convolution with the flipped kernel (a "full" correlation), which is what "transposed convolution" means.`,
          String.raw`Gradient for the kernel: $\partial L/\partial w_k=\sum_ig_i\,x_{i+k}$. For $g=(1,0,0)$ this is $(x_0,x_1,x_2)=(1,2,3)$: the correlation of the input with the output gradient, summed over all positions where the shared weight was used.`
        ],
        result: String.raw`A convolution is the linear map $y=Wx$ with $W$ banded Toeplitz: $-2$ at every position here, 3 parameters rather than 15. Backpropagation uses $W^{\mathsf T}$, the transposed convolution, and the kernel gradient sums over all positions. Locality and weight sharing are constraints on $W$, and they are what give translation equivariance.`
      },
      {
        tag: "Real world · image models",
        title: "Cost of the ResNet stem convolution versus a dense layer",
        problem: String.raw`The first layer of ResNet-50 takes a $224\times224\times3$ image and applies 64 filters of size $7\times7$ with stride 2 and padding 3. Compute the output size, parameter count, multiply-accumulate count, and compare with a dense layer producing the same output. Why does this layer account for a visible share of early latency?`,
        steps: [
          String.raw`Output size: $\lfloor(224+2\cdot3-7)/2\rfloor+1=\lfloor223/2\rfloor+1=112$, so the output is $112\times112\times64$.`,
          String.raw`Parameters: $7\times7\times3\times64=9{,}408$ (plus 64 biases if used, usually dropped before BatchNorm).`,
          String.raw`MACs: each output value needs $7\times7\times3=147$ multiply-adds, and there are $112\times112\times64=802{,}816$ outputs, so $147\times802{,}816=118{,}013{,}952$ MACs, about 0.118 GMACs (0.24 GFLOPs). This is about 3 percent of the roughly 4.1 GMACs of the whole network.`,
          String.raw`Dense equivalent: inputs $224\cdot224\cdot3=150{,}528$ and outputs $802{,}816$ give $1.21\times10^{11}$ weights, which is $483$ GB in float32 for one layer. The convolution needs $9{,}408$ numbers, a factor of $1.3\times10^{7}$ fewer.`,
          String.raw`Latency: the stem has few input channels (3), so tensor cores and vector units are poorly used (the reduction dimension is only 147), and its output activation is large ($112\cdot112\cdot64\cdot2$ B $=1.6$ MB in half precision), so it is memory-bound. This is why many modern models replace it with a $4\times4$ stride-4 "patchify" convolution or several $3\times3$ convolutions.`
        ],
        result: String.raw`The stem has 9,408 parameters and 118 million MACs and gives a $112\times112\times64$ output. Dense connectivity would need about $1.2\times10^{11}$ weights. Structured sparsity and sharing make image models feasible, but the first layer is still hardware-inefficient because of its low channel count.`
      }
    ],
    takeaway: "Padding and stride change which windows are used and the output shape. A convolution shares weights but not all possible inputs see identical boundaries.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Receptive field and parameters of stacked 3x3 convolutions",
        question: String.raw`Three stacked $3\times3$ convolutions (stride 1) each with $C=64$ input and output channels are compared with one $7\times7$ convolution with the same channels. Compute the receptive field of the stack, the parameter counts, and the number of nonlinearities. Why do VGG-style networks prefer the stack?`,
        hint: String.raw`Each extra $3\times3$ layer adds 2 to the receptive field. Parameters are $k^2C^2$ per layer.`,
        answer: [
          String.raw`Receptive field: $1+3\times2=7$, the same as one $7\times7$ convolution.`,
          String.raw`Parameters: stack $3\times9\times64^2=110{,}592$; single $7\times7$: $49\times64^2=200{,}704$. The stack uses $45$ percent fewer weights and the same fraction fewer multiply-adds per position. (Two $3\times3$ layers against one $5\times5$ give $73{,}728$ against $102{,}400$, a 28 percent saving.)`,
          String.raw`The stack has 3 nonlinearities instead of 1, so it can represent more complex functions with the same field of view, and it is easier to regularize because the $7\times7$ filter is constrained to be a composition.`,
          "Caveats: the stack needs to store more intermediate activations (3 feature maps instead of 1), which matters for memory in training, and the effective receptive field is Gaussian-like and smaller than the theoretical one, so networks often need more depth than the nominal field suggests."
        ]
      },
      {
        tag: "Real world · mobile vision",
        title: "Savings from a depthwise separable convolution",
        question: String.raw`A layer maps 128 input channels to 256 output channels with a $3\times3$ kernel. Compare a standard convolution with a depthwise $3\times3$ plus pointwise $1\times1$ convolution: parameters, and the savings ratio. Why do mobile networks use them although the real speedup is smaller than the ratio?`,
        hint: String.raw`The ratio is $\dfrac1{C_{\text{out}}}+\dfrac1{k^2}$.`,
        answer: [
          String.raw`Standard: $9\times128\times256=294{,}912$ parameters. Depthwise: $9\times128=1{,}152$. Pointwise: $128\times256=32{,}768$. Separable total $33{,}920$.`,
          String.raw`Ratio $33{,}920/294{,}912=0.115=1/256+1/9$, so an $8.7\times$ reduction in parameters and in multiply-adds (the same factor, since both scale with spatial positions).`,
          "Real speedup is smaller: depthwise convolutions have very low arithmetic intensity (each weight is used on one channel), so they are memory-bound and poorly mapped to matrix engines. Typical measured gains are 2 to 4 times on CPUs and phones, less on GPUs.",
          "Accuracy cost: the factorization assumes spatial and cross-channel mixing can be separated, which is a restriction of the general kernel (rank constraint on the weight tensor). MobileNet and EfficientNet compensate with more layers and wider channels, so compare at equal latency, not equal parameters."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Circulant convolution is diagonalized by the Fourier basis",
        question: "A circular convolution on length $n=8$ with kernel $(0.5,0.5)$ is a circulant matrix. Find the magnitudes of its eigenvalues, and show that convolution commutes with shifts. What does this say about the filter, and how is it related to the convolution theorem and to the cost of large kernels?",
        hint: String.raw`Eigenvectors are the DFT modes $e^{2\pi ijk/n}$. The eigenvalue for frequency $\omega$ is $\sum_mw_me^{-i\omega m}$.`,
        answer: [
          String.raw`For frequency $\omega_k=2\pi k/8$: $\lambda_k=0.5+0.5e^{-i\omega_k}=e^{-i\omega_k/2}\cos(\omega_k/2)$, so $|\lambda_k|=|\cos(\omega_k/2)|$.`,
          String.raw`For $k=0,\dots,4$: $1,\;0.9239,\;0.7071,\;0.3827,\;0$. The filter passes the constant signal unchanged and removes the highest frequency (alternating $+1,-1$) completely: it is a low-pass (moving average).`,
          "Shift equivariance: a circulant matrix $C$ commutes with the cyclic shift $S$ (itself a circulant), $CS=SC$. Hence shifting the input shifts the output (equivariance); in a CNN, pooling at the end then gives approximate invariance. Boundary effects and stride break it exactly.",
          String.raw`Convolution theorem: $\widehat{w*x}=\hat w\cdot\hat x$, so convolution costs $O(n\log n)$ via the FFT instead of $O(nk)$ directly. FFT-based convolution wins once kernels reach tens of taps or more, which is why long-convolution sequence models (such as Hyena and S4-style layers) use it for kernels as long as the sequence.`
        ]
      },
      {
        tag: "Real world · generative models",
        title: "Checkerboard artifacts from a transposed convolution",
        question: "A transposed convolution upsamples a length-4 signal to length 9 with kernel size 3 and stride 2 (each input writes a scaled kernel into the output, with overlaps added). How many writes land on each output position? Repeat for kernel size 4 (length 10). What does this predict for images and how do you fix it?",
        hint: String.raw`Input $i$ writes to positions $2i,\dots,2i+k-1$.`,
        answer: [
          String.raw`Output length $=(4-1)\cdot2+k$: $9$ for $k=3$. Input $i$ covers $2i,2i+1,2i+2$. Counting coverage over $i=0..3$: positions $0..8$ get $(1,1,2,1,2,1,2,1,1)$.`,
          String.raw`The overlap alternates between 1 and 2 (even positions in the interior get two contributions, odd positions one), so even an all-ones input yields an uneven output of $1,1,2,1,2,\dots$ This is a checkerboard pattern, and in 2-D it appears in both axes.`,
          String.raw`For $k=4$ the length is 10 and the coverage is $(1,1,2,2,2,2,2,2,1,1)$: uniform in the interior, because the kernel size is divisible by the stride. The rule is $k\bmod s=0$.`,
          "Fixes: choose a kernel size divisible by the stride, or upsample by nearest-neighbor or bilinear interpolation and then apply an ordinary convolution (the standard recommendation for image generators and decoders). Learned weights can also learn to compensate, but the artifacts frequently survive into gradients, since the backward pass of a strided convolution has the same coverage pattern."
        ]
      }
    ]
  },
  "c:scaled-dot-product-attention": {
    intro: "Attention makes each output a weighted mixture of values. A query describes what a position seeks, and keys describe what each candidate position offers. Dot products score the matches. Softmax normalizes those scores per query so the weights sum to one.",
    formula: String.raw`\operatorname{Attention}(Q,K,V)=\operatorname{softmax}_{\mathrm{keys}}\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    visual: {kind:"flow",steps:["Compare each query with the keys","Scale, mask and normalize scores","Use weights to mix values"],caption:"The mask can exclude unavailable tokens before the weights are normalized."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Derive the 1/sqrt(d_k) scaling and show what happens without it",
        problem: String.raw`Interviewer: "Why does attention divide the scores by $\sqrt{d_k}$?" Take $d_k=64$ and entries of $q$ and $k$ i.i.d. with mean 0 and variance 1. Derive the variance of the score, then use a softmax over 128 keys to quantify how peaked the attention is with and without scaling, including the effect on gradients.`,
        steps: [
          String.raw`The score is $s=q^{\mathsf T}k=\sum_{i=1}^{d_k}q_ik_i$. Each term has mean 0 and variance $E[q_i^2]E[k_i^2]=1$, and the terms are independent, so $\text{Var}(s)=d_k=64$ and the standard deviation is $8$.`,
          String.raw`Divide by $\sqrt{d_k}$: $\text{Var}(s/\sqrt{d_k})=1$. The scale of the logits is now independent of the head dimension, so a single temperature works for any $d_k$.`,
          String.raw`Without scaling, 128 scores with std 8 are spread over roughly $\pm16$. The largest of 128 draws is about $2.6$ standard deviations above the mean, near $+21$, and the rest are far lower, so softmax puts almost all mass on one key. A simulation gives a mean maximum attention probability of $0.775$ and an entropy of $0.66$ nats (against $\ln128=4.85$ for uniform).`,
          "With scaling the maximum probability is $0.069$ and the entropy is $4.37$ nats, so the attention is spread over many keys, as it should be at initialization.",
          String.raw`Gradient effect: the softmax Jacobian is $\text{diag}(p)-pp^{\mathsf T}$. When $p$ is nearly one-hot it is nearly the zero matrix: the simulated Jacobian norm is $0.204$ without scaling and $0.0646$ with scaling (1-hot gives 0 and uniform gives $1/n=0.0078$). Saturated softmax passes little gradient to the scores, so learning stalls. In half precision the unscaled scores of magnitude over 20 also risk overflow in the exponentials unless the max is subtracted.`
        ],
        result: String.raw`Score variance is $d_k$ (std 8 for $d_k=64$), so dividing by $\sqrt{d_k}$ restores unit variance. Without it softmax saturates (mean max probability 0.78, entropy 0.66 nats), and the gradient through softmax collapses; with it attention starts diffuse (entropy 4.37 of a possible 4.85). The scale is chosen to keep logits in the sensitive range of softmax.`
      },
      {
        tag: "Real world · LLM inference",
        title: "KV-cache memory for a 7B model, and why decoding is memory-bound",
        problem: "A 7B-parameter decoder has 32 layers, 32 attention heads, head size 128 and stores keys and values in float16. How many bytes does the KV cache take per token? How much for a 4096-token context, and for a batch of 16 such sequences? Compare the time to read this cache at 2 TB/s with the time to read the 13.5 GB of weights, and say what grouped-query attention changes.",
        steps: [
          String.raw`Per token, per layer, we store one key and one value vector for each of 32 heads: $2\times32\times128=8{,}192$ values of 2 bytes, or 16,384 bytes. For 32 layers: $32\times16{,}384=524{,}288$ bytes, exactly 0.5 MiB per token.`,
          String.raw`For 4096 tokens: $4096\times0.5\text{ MiB}=2\text{ GiB}$ per sequence. For a batch of 16: $32$ GiB ($3.44\times10^{10}$ bytes), more than twice the $13.5$ GB of weights, so the cache dominates memory at long context.`,
          String.raw`Decode step time: each generated token must read all weights once (shared by the batch) and the whole cache (one per sequence). At 2 TB/s (a round figure for a modern accelerator): weights $13.5\text{ GB}/2\text{ TB/s}=6.7$ ms; cache $34.4\text{ GB}/2\text{ TB/s}=17.2$ ms. Total about 24 ms per step per batch, so the cache is $72$ percent of memory traffic and sets the latency. Compute is far below the limit: the arithmetic intensity is about 1 FLOP per byte.`,
          "Grouped-query attention with 8 key-value heads (each shared by 4 query heads) reduces the cache by 4: 0.125 MiB per token, 8 GiB for the batch of 16 at 4096 tokens, and the cache read time drops to 4.3 ms. Multi-query attention (1 head) shrinks it by 32.",
          "Other levers: quantizing the cache to 8 or 4 bits (2 to 4 times smaller), paged allocation to avoid fragmentation (vLLM-style), sliding-window attention, and prefix sharing across requests. All reduce bytes, because bytes, not FLOPs, are the bottleneck."
        ],
        result: "The KV cache costs 524,288 bytes per token, 2 GiB per 4096-token sequence and 32 GiB for a batch of 16, which takes 17 ms to read against 6.7 ms for the weights. Decode latency is therefore governed by memory bandwidth, and grouped-query attention cuts the cache traffic fourfold at a small quality cost."
      }
    ],
    takeaway: "Normalize over keys, not queries. A mask belongs before softmax, and a fully masked row needs explicitly defined behavior.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Compute one attention output by hand",
        question: String.raw`Let $d_k=2$, the query $q=(1,0)$, keys $K=\{(1,0),(0,1),(1,1)\}$ and values $V=\{(1,0),(0,1),(2,2)\}$. Compute the scores, softmax weights and output. Then say which key gets the most weight and why two keys tie.`,
        hint: String.raw`Scores are $q^{\mathsf T}k_j/\sqrt{d_k}$, then softmax, then a weighted sum of the values.`,
        answer: [
          String.raw`Raw dot products: $(1,0,1)$. Divide by $\sqrt2$: $(0.7071,\,0,\,0.7071)$.`,
          String.raw`Softmax: $e^{0.7071}=2.0281$, $e^0=1$. Sum $=2.0281+1+2.0281=5.0562$. Weights $=(0.4011,\,0.1978,\,0.4011)$, which sum to 1.`,
          String.raw`Output $=0.4011\,(1,0)+0.1978\,(0,1)+0.4011\,(2,2)=(0.4011+0.8022,\;0.1978+0.8022)=(1.2033,\;1.0000)$.`,
          String.raw`Keys 1 and 3 tie because both have the same dot product with $q$ (the second coordinate of $q$ is 0), even though their norms differ. Attention depends on direction and norm only through $q^{\mathsf T}k$, and the output mixes values, so the value $(2,2)$ pulls the result beyond the first value. Without the $1/\sqrt2$ the weights would be $(0.4223,0.1554,0.4223)$.`
        ]
      },
      {
        tag: "Real world · long-context serving",
        title: "Memory of the full score matrix at 32k tokens",
        question: String.raw`A naive implementation materializes the $n\times n$ score matrix in float16 for each head. For $n=32{,}768$ and 32 heads, how large is it per layer for one sequence? What does FlashAttention change and what does it not change?`,
        hint: "$32{,}768=2^{15}$, so $n^2=2^{30}$ entries.",
        answer: [
          String.raw`One head: $2^{30}\times2\text{ B}=2$ GiB. 32 heads: $64$ GiB for a single layer of one sequence, far beyond the memory of a 40 or 80 GB device if the matrix were kept (and it is also needed again for the backward pass).`,
          String.raw`FlashAttention computes the softmax in tiles with an online running maximum and sum, so the $n\times n$ matrix is never written to main memory. Extra memory is $O(n)$ and the number of memory reads and writes falls sharply, which gives speedups even at moderate $n$ because attention is memory-bound.`,
          String.raw`What it does not change: the exact result (it is not an approximation), and the number of FLOPs, which stays $4n^2d$ per head for the forward pass. At $n=32{,}768$, $d_{\text{head}}=128$: $4\times2^{30}\times128=5.5\times10^{11}$ FLOPs per head per layer, so compute time still grows quadratically.`,
          String.raw`For KV-cache size in decoding, the cost is linear in $n$ (the score row is $1\times n$), so the quadratic memory problem is specific to prefill and training.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Which symmetries does attention have?",
        question: "(a) Show that without positional information, permuting the input tokens permutes the outputs of self-attention in the same way. (b) Show that adding the same vector $c$ to every key leaves the output unchanged, but adding it to every value shifts the output by $c$. (c) Why does (b) matter for implementation?",
        hint: String.raw`For (b), the added term in the scores is $q^{\mathsf T}c$, which does not depend on the key index, and softmax is invariant to adding a constant to all logits.`,
        answer: [
          String.raw`(a) Each output row $i$ is $\sum_j\text{softmax}_j(q_i^{\mathsf T}k_j)v_j$, a sum over the set of key-value pairs. Permuting tokens permutes queries (so rows of the output) and reorders the sum over $j$, which does not change a sum. Hence the layer is permutation equivariant: $\text{Attn}(PX)=P\,\text{Attn}(X)$. A numerical check gives a difference of exactly 0. This is why positional information must be injected separately.`,
          String.raw`(b) New scores $q^{\mathsf T}(k_j+c)=q^{\mathsf T}k_j+q^{\mathsf T}c$. The extra term is the same for all $j$, so the softmax is unchanged, and so is the output (numerical difference $10^{-16}$). Adding $c$ to values gives $\sum_jp_j(v_j+c)=\sum_jp_jv_j+c$, since the weights sum to 1: the output shifts by $c$.`,
          String.raw`(c) The softmax shift invariance is the reason subtracting the row maximum is exact, and also why a key bias term has no effect on attention: key biases in $W_K$ are redundant and can be dropped. Value biases are not redundant but can be folded into the output projection. Masking with $-\infty$ is also an instance: a masked key gets weight exactly 0.`,
          String.raw`Trap: using $-10^9$ as the mask in float16 produces $-\infty$ on conversion (the minimum is $-65504$), and an entire masked row gives NaN (softmax of all $-\infty$). Use the finite minimum of the dtype and make sure each row has at least one valid key.`
        ]
      },
      {
        tag: "Real world · LLM inference",
        title: "Throughput limit of decoding at batch size 16",
        question: "Using the 7B model above (weights 13.48 GB, cache 2 GiB per 4096-token sequence) at a memory bandwidth of 2 TB/s, estimate the maximum tokens per second at batch sizes 1 and 16 with a 4096-token context for every sequence. Why does a larger batch help the weights but not the cache?",
        hint: String.raw`Time per step $=(\text{weights}+B\times\text{cache per sequence})/\text{bandwidth}$, and the step produces $B$ tokens.`,
        answer: [
          "Batch 1: bytes $=13.48+2.147=15.63$ GB; time $7.8$ ms; $128$ tokens per second.",
          String.raw`Batch 16: bytes $=13.48+16\times2.147=47.8$ GB; time $23.9$ ms; $16/0.0239=669$ tokens per second in total, i.e. $42$ per sequence. Total throughput is 5.2 times higher, but per-user speed has dropped to about a third.`,
          String.raw`Weights are read once per step regardless of $B$, so their cost per token falls as $1/B$. Each sequence has its own cache, which has to be read in full, so its cost per token is constant. As $B$ grows, the cache dominates: throughput saturates near $2\text{ TB/s}/2.147\text{ GB}=931$ tokens per second at 4096 context.`,
          "These are upper bounds (real kernels reach 60 to 80 percent of bandwidth). Raising the ceiling needs smaller cache entries: GQA (4 times), 8-bit cache (2 times) or shorter contexts; this is why serving systems report KV bytes per token as a key design number."
        ]
      }
    ]
  },
  "c:positional-encodings-and-rotary-embeddings": {
    intro: "Self-attention needs information about token order. Absolute positional encodings can add a pattern that depends on each index. Rotary position embeddings, called RoPE, instead rotate pairs of query and key coordinates by position-dependent angles, using different frequencies for different pairs.",
    formula: String.raw`(R_iq)^{\mathsf T}(R_jk)=q^{\mathsf T}R_{j-i}k\quad\text{for the same rotation frequency}`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Prove that rotary embeddings make attention scores depend only on relative position",
        problem: String.raw`In a rotary embedding, a 2-D pair of query or key coordinates at position $m$ is rotated by the angle $m\theta$. Take $\theta=0.5$, $q=(1,0)$ and $k=(0.6,0.8)$. Prove that the score $\langle R_mq,R_nk\rangle$ depends only on $n-m$, and verify it numerically for the position pairs $(0,2)$, $(3,5)$ and $(10,12)$.`,
        steps: [
          String.raw`Define $R_\phi=\begin{pmatrix}\cos\phi&-\sin\phi\\\sin\phi&\cos\phi\end{pmatrix}$, so a token at position $m$ gets $R_{m\theta}q$. Rotations satisfy $R_\alpha^{\mathsf T}=R_{-\alpha}$ and $R_\alpha R_\beta=R_{\alpha+\beta}$.`,
          String.raw`Then $\langle R_{m\theta}q,R_{n\theta}k\rangle=q^{\mathsf T}R_{m\theta}^{\mathsf T}R_{n\theta}k=q^{\mathsf T}R_{(n-m)\theta}k$. Absolute positions have vanished: only the offset $n-m$ appears. This is the key property that makes the score a function of content and relative distance.`,
          String.raw`Numbers for offset 2: the angle is $(n-m)\theta=1.0$ rad, $\cos1=0.5403$, $\sin1=0.8415$. $R_1k=(0.6\cdot0.5403-0.8\cdot0.8415,\;0.6\cdot0.8415+0.8\cdot0.5403)=(-0.3490,\,0.9372)$. Then $q^{\mathsf T}R_1k=-0.3490$.`,
          String.raw`Direct check for $(m,n)=(3,5)$: $R_{1.5}q=(0.0707,\,0.9975)$ and $R_{2.5}k=(-0.9595,\,-0.2818)$. Dot product: $0.0707\times(-0.9595)+0.9975\times(-0.2818)=-0.0678-0.2811=-0.3490$. The same value results for $(0,2)$ and $(10,12)$ (computed numerically to 15 digits).`,
          String.raw`Properties worth stating: rotations preserve norms, so $\|R_mq\|=\|q\|$ and the magnitude of attention logits is not distorted by position; the encoding is applied to $q$ and $k$ only (not $v$), at each layer; and it has no parameters. Contrast with additive absolute encodings, where position information is mixed into the content and the dependence on offset must be learned.`
        ],
        result: String.raw`Since $R_m^{\mathsf T}R_n=R_{n-m}$, the score equals $q^{\mathsf T}R_{(n-m)\theta}k$ and depends only on the offset: here $-0.3490$ for every pair two apart. RoPE injects relative position into the dot product exactly, at no parameter cost, and leaves vector norms unchanged.`
      },
      {
        tag: "Real world · long-context LLMs",
        title: "RoPE frequencies, wavelengths, and position interpolation to extend context",
        problem: String.raw`A model with head size 128 and base 10,000 was trained with context 4096. The angles are $\theta_i=10000^{-i/64}$ for the 64 coordinate pairs $i=0,\dots,63$. Compute some frequencies and wavelengths, count how many pairs complete less than one full turn within the training context, and explain why position interpolation with factor 4 extends the context to 16,384 tokens.`,
        steps: [
          String.raw`Frequencies: $\theta_0=1$ rad per token, $\theta_1=0.866$, $\theta_{32}=10000^{-1/2}=0.01$, and $\theta_{63}=1.155\times10^{-4}$. Wavelength (tokens per full turn) is $2\pi/\theta_i$: $6.28$ for $i=0$, $628$ for $i=32$ and $54{,}410$ for $i=63$.`,
          "Pair 0 rotates about once every 6 tokens: it resolves very local order. Pair 63 turns only $4096/54410=7.5$ percent of a circle across the full training window, so it behaves almost like a content-only channel with a slow positional drift.",
          String.raw`Count the pairs with wavelength above 4096: $10000^{i/64}>4096/2\pi=652$ means $i>45$, so $i=46,\dots,63$ gives 18 pairs. Above 16,384: $i\ge55$, giving 9 pairs. Above 2048: $i\ge41$, giving 23 pairs. Those low-frequency pairs have never seen a complete cycle in training.`,
          "Extrapolating to position 16,000 directly feeds angles never seen in training: the high-frequency pairs are fine (they are periodic and covered many times) but the low-frequency pairs get phases outside the trained range, and attention quality degrades sharply beyond the trained length.",
          String.raw`Position interpolation maps position $m\to m/4$, so position 16,000 becomes 4000, inside the trained range for every pair. The cost is that neighbors are now only $\theta_i/4$ apart, which compresses the high-frequency pairs and loses some local resolution, so a short fine-tune is needed. NTK-aware scaling and YaRN avoid this by changing the base, so that only low-frequency pairs are stretched.`
        ],
        result: "Wavelengths range from 6 tokens (pair 0) to 54,410 tokens (pair 63), and 18 of 64 pairs have wavelength above the 4096 training context. Scaling positions by $1/4$ puts a 16,000-token position at 4,000 and keeps all angles in the trained range, at the cost of local resolution that a brief fine-tune recovers."
      }
    ],
    takeaway: "RoPE gives attention scores a relative-position dependence; it does not magically guarantee good behavior beyond the positions a model saw in training.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Sinusoidal encodings: shifting is a rotation",
        question: String.raw`The original transformer encodes position $p$ in a pair as $(\sin\omega p,\cos\omega p)$. Show that the encoding at $p+k$ is a fixed linear map (rotation) of the encoding at $p$, with a matrix depending only on $k$. Verify with $\omega=0.5$, $p=3$, $k=2$. Why does this property matter?`,
        hint: String.raw`Use the angle-addition formulas for $\sin(a+b)$ and $\cos(a+b)$.`,
        answer: [
          String.raw`$\sin(\omega p+\omega k)=\sin\omega p\cos\omega k+\cos\omega p\sin\omega k$ and $\cos(\omega p+\omega k)=-\sin\omega p\sin\omega k+\cos\omega p\cos\omega k$. In matrix form, $\begin{pmatrix}\sin\omega(p+k)\\\cos\omega(p+k)\end{pmatrix}=\begin{pmatrix}\cos\omega k&\sin\omega k\\-\sin\omega k&\cos\omega k\end{pmatrix}\begin{pmatrix}\sin\omega p\\\cos\omega p\end{pmatrix}$. The matrix depends only on $k$.`,
          String.raw`Numbers: $\omega p=1.5$ gives $(\sin,\cos)=(0.9975,0.0707)$, and $\omega k=1$ gives $\cos1=0.5403$, $\sin1=0.8415$. First component: $0.5403\times0.9975+0.8415\times0.0707=0.5390+0.0595=0.5985$, and $\sin2.5=0.5985$. Second: $-0.8415\times0.9975+0.5403\times0.0707=-0.8394+0.0382=-0.8011=\cos2.5$. Both match.`,
          "Why it matters: it lets a linear layer compute offset-dependent features, so in principle attention can learn to attend to \"the token $k$ positions back\" by learning a linear map. RoPE takes this one step further by applying the rotation to $q$ and $k$ directly rather than adding the encoding to the input.",
          "Limitations: with additive sinusoidal encodings the content and position information are mixed in $W_Q,W_K$, and in practice the learned models extrapolate poorly past the training length. The fact that the shift is a rotation does not guarantee that the network will use it."
        ]
      },
      {
        tag: "Real world · model selection",
        title: "How much of the rotary spectrum is unused at a given context?",
        question: "With base 10,000 and 64 pairs, count the pairs whose wavelength exceeds 2048, 4096 and 16,384 tokens. Which fraction of pairs has fewer than one full cycle at a 4096-token context? What would raising the base to 500,000 (as in some long-context models) do to the wavelength of pair 63?",
        hint: String.raw`Wavelength $=2\pi\cdot\text{base}^{i/64}$. Solve for $i$.`,
        answer: [
          "$>2048$: $10000^{i/64}>326$ gives $i>40.2$, so $i=41..63$: 23 pairs. $>4096$: $i>45.03$, so 46..63: 18 pairs. $>16{,}384$: $i>54.7$, so 55..63: 9 pairs.",
          "At a 4096-token context, 18 of 64 pairs ($28$ percent) never complete a cycle. They act as slowly varying position features and tell the model the coarse location, not the fine offset.",
          String.raw`With base $5\times10^5$: pair 63 has $\theta_{63}=(5\times10^5)^{-63/64}=2.46\times10^{-6}$, wavelength $\approx2.6\times10^{6}$ tokens, about 47 times longer than with base 10,000 ($54{,}410$). Raising the base slows the rotations, so the position range that the low-frequency pairs distinguish grows with it. This is why long-context models raise the base before fine-tuning.`,
          "Trade-off: a larger base also reduces the resolution available to the mid-frequency pairs, so one usually retrains or fine-tunes with the new base and verifies short-context quality did not regress."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why RoPE rotates queries and keys but not values",
        question: String.raw`Suppose a variant also rotates each value by its position, $v_n\to R_{n\theta}v_n$. Show that shifting all positions by $s$ then rotates the attention output by $R_{s\theta}$ instead of leaving it unchanged, and give the numbers for $\theta=0.5$, $s=2$ and a single key with $v=(1,0)$. What does standard RoPE guarantee instead?`,
        hint: String.raw`Attention weights depend on $n-m$ only. The output is $\sum_np_{mn}R_{n\theta}v_n$.`,
        answer: [
          String.raw`The weights $p_{mn}$ are unchanged by a global shift (they depend on $n-m$). The output at position $m$ with rotated values is $\sum_np_{mn}R_{n\theta}v_n$. After shifting every position by $s$ it becomes $\sum_np_{mn}R_{(n+s)\theta}v_n=R_{s\theta}\sum_np_{mn}R_{n\theta}v_n$: the old output rotated by $s\theta$.`,
          String.raw`Single key, $v=(1,0)$, $s=2$, $\theta=0.5$: angle $1.0$ rad ($57.3^\circ$), so the output moves from $(1,0)$ to $(\cos1,\sin1)=(0.5403,0.8415)$. The norm stays 1. In a random test with several tokens the outputs changed by up to $0.99$ in a coordinate, while the norms were preserved.`,
          "Standard RoPE leaves values alone, so a global shift of all positions leaves both attention weights and outputs unchanged (verified to $10^{-15}$): the layer is shift-invariant, the property needed for translation of the context window and for cache reuse of tokens at different absolute positions.",
          String.raw`A fix, if you do want rotated values, is to rotate the output back by $R_{-m\theta}$, giving $\sum_np_{mn}R_{(n-m)\theta}v_n$, which is again relative. Some variants do this, but they add cost and have not shown a clear gain over the simple design.`
        ]
      },
      {
        tag: "Real world · LLM serving debugging",
        title: "A KV-cache bug that puts a key at the wrong position",
        question: "A serving system caches keys after RoPE is applied. A bug stores the key of the token at position 20 with rotation for position 0. For a query and key that are identical unit vectors in each pair, the correct score contribution of each pair at offset 0 is 1. What is it with the bug, for pairs $i=0,4,8,16,32,63$ (base 10,000, 64 pairs)? Which pairs are the most affected and what symptoms would you see?",
        hint: String.raw`The angle error is $20\theta_i$, so the contribution becomes $\cos(20\theta_i)$.`,
        answer: [
          String.raw`$\theta_i=10000^{-i/64}$: $\theta_0=1$, $\theta_4=0.562$, $\theta_8=0.316$, $\theta_{16}=0.1$, $\theta_{32}=0.01$, $\theta_{63}=1.15\times10^{-4}$. Angle errors $20\theta_i$: $20$, $11.25$, $6.32$, $2.0$, $0.2$ and $0.0023$ rad.`,
          String.raw`Contributions $\cos(20\theta_i)$: $0.408$, $0.249$, $0.999$, $-0.416$, $0.980$, $0.999997$ (instead of 1 each). Note $20$ rad $=1.150$ rad modulo $2\pi$ (about $66^\circ$), which is where the value $0.408$ for pair 0 comes from; pair 8 is accidentally close to a full turn.`,
          "The high- and mid-frequency pairs are scrambled (some even flip sign) while the lowest-frequency pairs are nearly intact. So the model still sees the correct coarse position but the fine relative order is wrong for a 20-token error.",
          "Symptoms: not a crash, but degraded quality that grows with context, such as repetition, ignoring nearby tokens, broken code syntax or wrong number copying, and perplexity much worse than the offline evaluation. Test: compare logits from incremental decoding with logits from a single full-sequence forward pass on the same text (they should match to numerical precision), and check that position ids passed to RoPE equal the cache length."
        ]
      }
    ]
  },
  "c:low-rank-adaptation-lora": {
    intro: "Low-rank adaptation (LoRA) freezes a model's existing weight matrix and learns a smaller update as the product of two thin matrices. Their shared width, the rank budget, limits how many independent directions the update can use. The original matrix can still be full rank.",
    formula: String.raw`W'=W+\frac{\alpha}{r}BA,\quad B\in\mathbb R^{d_{\mathrm{out}}\times r},\quad A\in\mathbb R^{r\times d_{\mathrm{in}}}`,
    visual: {kind:"flow",steps:["Keep the original weight path","Map input down to rank $r$ and back up","Add the scaled update"],caption:"The narrow intermediate dimension controls the parameter and capacity trade-off."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "LoRA on a 7B model: trainable parameters and optimizer memory",
        problem: String.raw`You fine-tune a 7B model (6.738 billion parameters, $d=4096$, 32 layers) with LoRA of rank $r=16$ on the query and value projections of every layer. Count the trainable parameters, the optimizer memory (assume 16 bytes per trained parameter: 4 for the fp32 master weight, 4 for the gradient, 8 for Adam's two moments), and compare with full fine-tuning. Explain the initialization of $A$ and $B$ and the scale $\alpha/r$.`,
        steps: [
          String.raw`Per adapted $4096\times4096$ matrix: $W+\frac\alpha rBA$ with $B\in\mathbb R^{4096\times16}$ and $A\in\mathbb R^{16\times4096}$ has $2\times4096\times16=131{,}072$ parameters, against $4096^2=16{,}777{,}216$ for the matrix: $0.78$ percent, or 128 times fewer.`,
          String.raw`Number of adapted matrices: 2 per layer times 32 layers = 64. Trainable parameters: $64\times131{,}072=8{,}388{,}608$, which is $0.1245$ percent of $6.738\times10^9$.`,
          String.raw`Optimizer state: $8.39\times10^6\times16=134$ MB. Full fine-tuning: $6.738\times10^9\times16=107.8$ GB ($100.4$ GiB), before counting activations. LoRA still has to keep the frozen base weights (13.48 GB in bf16) and activations, but the training state is cut by about 800 times, so the job fits on one 24 to 40 GB GPU if the base is quantized or small enough.`,
          String.raw`Initialization: $A$ random (Gaussian or Kaiming), $B=0$. Then $BA=0$ and the adapted model is exactly the pretrained model at step 0, so training starts from the pretrained function and not from a perturbed one. The scale $\alpha/r$ (for example $\alpha=32$, $r=16$ gives 2) multiplies the update, so that changing $r$ does not change the effective learning rate much, and $\alpha$ can be treated as a fixed hyperparameter.`,
          String.raw`Gradients at step 0: $\partial L/\partial B=\frac\alpha rGA^{\mathsf T}\ne0$ but $\partial L/\partial A=\frac\alpha rB^{\mathsf T}G=0$ (with $G=\partial L/\partial W$). So $B$ moves first, then $A$ begins to receive gradient. That is why zero-initializing only one of the two factors is essential (zeros in both would give no gradient at all).`
        ],
        result: "Rank 16 on $W_q$ and $W_v$ gives 8,388,608 trainable parameters (0.12 percent) and 134 MB of training state versus 107.8 GB for full fine-tuning. Zero-initializing $B$ keeps the starting model identical to the base, while the random $A$ lets gradients reach $B$ immediately."
      },
      {
        tag: "Real world · multi-tenant serving",
        title: "Serving 1000 customer adapters on one base model",
        problem: "A platform has 1000 customers, each with a LoRA adapter (same configuration as above, 8,388,608 parameters in bf16). Compare the storage of 1000 adapters with 1000 fully fine-tuned copies. Estimate the extra per-token compute of an unmerged adapter, and say when merging the adapter into the weights is a good idea.",
        steps: [
          String.raw`One adapter in bf16: $8{,}388{,}608\times2=16.78$ MB. One thousand adapters: $16.78$ GB, which fits in the memory of a single accelerator next to the base model, or can be loaded on demand from disk.`,
          String.raw`One full copy in bf16: $6.738\times10^9\times2=13.48$ GB. One thousand copies: $13.48$ TB, roughly 800 times more, and each copy would need its own GPU memory when active.`,
          String.raw`Extra compute per token and per adapted matrix: $x\mapsto Wx+\frac\alpha rB(Ax)$. The adapter costs $2\times(4096\times16+16\times4096)=262{,}144$ FLOPs against $2\times4096^2=33{,}554{,}432$ for the base matrix: $0.78$ percent more FLOPs. But the two skinny matrix products have low arithmetic intensity and extra kernel launches, so unmerged latency is higher than the FLOP ratio suggests.`,
          "Batching across tenants: different requests in a batch use different adapters, so serving stacks (S-LoRA, Punica-style kernels) gather the right $A$ and $B$ per request and run the shared base matmul once. This keeps the base weights shared, which is the whole economic point.",
          String.raw`Merging $W'=W+\frac\alpha rBA$ gives zero extra latency, and is best for a single dedicated adapter, but it creates a full weight copy, requires re-merging to switch adapters and introduces rounding in low precision (see the practice problem on bf16 merging). Use unmerged adapters for many tenants and merge for a single high-volume deployment.`
        ],
        result: "Adapters cost 16.78 MB each, so 1000 take 16.8 GB versus 13.5 TB for full copies, and they add about 0.8 percent FLOPs per adapted matrix when unmerged. Low-rank adaptation makes per-customer customization economical because the base model is shared and only small matrices are swapped."
      }
    ],
    takeaway: "The limit is on the update, not on the final adapted layer. A larger rank gives more flexibility at greater memory cost; smaller is not always adequate.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Rank, parameter savings and break-even",
        question: String.raw`For a $d\times d$ weight matrix and LoRA rank $r$, give the parameter ratio $2dr/d^2$. For $d=4096$ and $r=16$ compute the savings factor, and find the rank at which LoRA stops saving parameters. Repeat the break-even for a $100\times100$ matrix. When is full fine-tuning still preferable?`,
        hint: "LoRA saves parameters while $2dr<d^2$.",
        answer: [
          "Ratio $=2r/d$. For $d=4096$, $r=16$: $32/4096=0.0078$, so the matrix has 128 times fewer trainable parameters ($131{,}072$ against $16{,}777{,}216$).",
          String.raw`Break-even: $2dr=d^2\Rightarrow r=d/2=2048$ for $d=4096$; for a $100\times100$ matrix $r=50$. At higher ranks the factored form has more parameters than the dense matrix and no longer makes sense (and the product can have rank at most $d$ anyway).`,
          String.raw`In practice, useful ranks are 4 to 64, nowhere near break-even. A rank-16 update has only $16\times(4096+4096)=131{,}072$ degrees of freedom per matrix; empirical results show that fine-tuning updates for many downstream tasks have low intrinsic rank.`,
          "Full fine-tuning is preferable when the new task differs a lot from pretraining (for example, teaching a new language or a new modality), when the data is large enough to need high-rank updates, or when you need to maximize quality and can afford the memory. Trap: using a very low rank and concluding that LoRA \"does not work\" without sweeping rank and the target modules."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why zero-initialize only B",
        question: String.raw`Consider $\Delta W=\frac\alpha rBA$ and a loss with $G=\partial L/\partial W$ at the adapted weight. Derive $\partial L/\partial A$ and $\partial L/\partial B$. What happens if both $A$ and $B$ are initialized to zero? What if both are random with large scale? Check with $B=(1,2)^{\mathsf T}$ and $A=(3,-1,0)$ that $BA$ has rank 1.`,
        hint: String.raw`With $W'=W+sBA$, $dL=\langle G,s\,dB\,A+s\,B\,dA\rangle$ where $s=\alpha/r$.`,
        answer: [
          String.raw`$\partial L/\partial B=sGA^{\mathsf T}$ and $\partial L/\partial A=sB^{\mathsf T}G$ (shapes: $d_{\text{out}}\times r$ and $r\times d_{\text{in}}$).`,
          String.raw`With $B=0$: $\partial L/\partial A=0$ but $\partial L/\partial B=sGA^{\mathsf T}\ne0$ because $A$ is random. After the first update $B\ne0$, and then $A$ receives gradient too. The model starts at the pretrained function exactly.`,
          String.raw`If both are zero, both gradients vanish (each is multiplied by the other factor), so nothing ever trains: a saddle point at the origin. If both are random with a large scale, $\Delta W\ne0$ at step 0, so the model starts away from the pretrained solution and can lose pretrained behavior (visible as a big initial loss spike).`,
          String.raw`Rank check: $BA=\begin{pmatrix}1\\2\end{pmatrix}(3,\,-1,\,0)=\begin{pmatrix}3&-1&0\\6&-2&0\end{pmatrix}$. The second row is twice the first, so the rank is 1, which equals the inner dimension $r=1$ here. In general $\text{rank}(BA)\le r$.`
        ]
      },
      {
        tag: "Interview · data science",
        title: "How much of an update does a rank-2 approximation keep?",
        question: String.raw`A full fine-tuning update $\Delta W$ has singular values $(10,5,1,0.5,0.1)$. By the Eckart-Young theorem, what is the best rank-2 approximation error in Frobenius norm and in spectral norm? What fraction of the squared Frobenius norm does it keep, and what is the relative error in norm? Why can the "energy" fraction be misleading?`,
        hint: "Eckart-Young: the error of the best rank-$r$ approximation uses the discarded singular values.",
        answer: [
          String.raw`Total squared norm: $100+25+1+0.25+0.01=126.26$, so $\|\Delta W\|_F=11.2365$.`,
          String.raw`Rank 2 keeps $100+25=125$: $125/126.26=0.99002$, i.e. 99.0 percent of the energy. The discarded part has squared norm $1.26$, so the Frobenius error is $\sqrt{1.26}=1.1225$. The spectral-norm error is the first discarded singular value, $\sigma_3=1$.`,
          "Relative error in norm: $1.1225/11.2365=0.0999$, about 10 percent. So \"99 percent energy\" corresponds to a 10 percent error in length, since energy is a squared quantity.",
          "Is that error harmful? It depends on whether the discarded directions matter for the task. A small singular value can still be important if the inputs excite that direction strongly, so the true test is evaluation loss. This is also why LoRA rank is chosen empirically, and why methods that allocate rank adaptively across layers (for example AdaLoRA) can help."
        ]
      },
      {
        tag: "Real world · model deployment",
        title: "Merging an adapter into bf16 weights loses small updates",
        question: String.raw`A base weight $w=0.02$ is stored in bfloat16 (8 bits of precision), where it is represented as $0.02001953$ and the spacing between neighbors is $2^{-13}=1.22\times10^{-4}$. Merging adds LoRA deltas of $3\times10^{-5}$, $6\times10^{-5}$ and $1.2\times10^{-4}$. Which deltas survive rounding? What do you do about it in a deployment pipeline?`,
        hint: String.raw`A value is rounded to the nearest representable number, so deltas below half the spacing ($6.1\times10^{-5}$) vanish.`,
        answer: [
          String.raw`Half spacing: $6.10\times10^{-5}$. A delta of $3\times10^{-5}$ is below it, so the merged weight rounds back to $0.02001953$ (update lost). $6\times10^{-5}$ is just below the threshold, and is also lost. $1.2\times10^{-4}$ is almost a whole spacing, so it rounds to $0.02001953+1.22\times10^{-4}=0.02014153$ (kept, with a $2$ percent quantization error).`,
          String.raw`The adapter's effect is concentrated in deltas that are small compared with the weights: typical $\Delta W$ entries are $10^{-4}$ to $10^{-5}$ when weights are around $10^{-2}$. Merging in bf16 can therefore silently erase a large part of the fine-tune, and the merged model is less accurate than the unmerged one.`,
          String.raw`Remedy: merge in float32 (upcast $W$, add $\frac\alpha rBA$, then round once to the final dtype), compare merged and unmerged outputs on a validation set, and keep the unmerged adapter if the difference is material. Rounding to nearest is deterministic, so the errors do not average out.`,
          "The same effect explains why low-precision weight updates need a float32 master copy in training (see the numeric precision lessons): an update smaller than half the spacing leaves the weight unchanged."
        ]
      }
    ]
  }
});
