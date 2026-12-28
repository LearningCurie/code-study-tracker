Object.assign(window.MATH_LESSONS, {
  "c:information-content-and-surprise": {
    intro:"An unlikely outcome tells you more when it happens than an almost certain one. Information content measures that surprise. With base-2 logarithms the unit is bits; with natural logarithms it is nats. The negative sign makes surprise nonnegative for probabilities at most one.",
    formula:String.raw`I(x)=-\log_2 p(x),\qquad I(x,y)=I(x)+I(y)\quad\text{for independent outcomes}`,
    example:"Seeing an outcome with probability $1/8$ provides 3 bits of surprise because 8 is $2^3$. An event with probability 1 provides 0 bits. An outcome assigned probability zero has infinite model surprise.",
    takeaway:"Surprise describes one realized outcome. Entropy averages it over a distribution and answers a different question.",
    practice:[
      {title:"Rank two events",question:"Which is more surprising: an event with probability 1/4 or one with probability 1/16? By how many bits?",hint:"Write both probabilities as powers of two.",answer:"The first is 2 bits and the second is 4 bits. The 1/16 event is more surprising by 2 bits."},
      {title:"Explain an anomaly score",question:"A monitoring model gives independent probabilities of 1/8 and 1/4 to two observations. What is the total surprise? What if the second observation is a duplicate of the first?",hint:"Multiply only if the model's independence assumption holds.",answer:"Under independence the joint probability is 1/32, or 5 bits. An exact duplicate provides no new surprise once the first observation is known: its conditional probability is one. The pair then has only the original 3 bits, and the independent probability assumptions no longer apply."}
    ]
  },
  "c:entropy": {
    intro:"Entropy is the average surprise you expect before seeing an outcome. Weight each outcome's surprise by its probability. A fair coin leaves more uncertainty than a coin that nearly always lands heads.",
    formula:String.raw`H(P)=-\sum_{x:p(x)>0} p(x)\log_2 p(x)\quad\text{bits}`,
    visual:{kind:"plot",x:"probability of heads",y:"entropy (bits)",series:[{label:"Binary entropy",points:[[0,0],[.05,.286],[.1,.469],[.2,.722],[.3,.881],[.4,.971],[.5,1],[.6,.971],[.7,.881],[.8,.722],[.9,.469],[.95,.286],[1,0]]}],caption:"A fair coin is hardest to predict and has the most entropy. At either endpoint the outcome is known."},
    example:String.raw`For $P=(1/2,1/4,1/4)$, the surprises are 1, 2, and 2 bits. Average them with the matching probabilities: $(1/2)1+(1/4)2+(1/4)2=1.5$ bits.`,
    takeaway:"Define a zero-probability term as zero by its limit. The entropy of a distribution is not a probability and need not be below one.",
    practice:[
      {title:"Recognize certainty",question:"Compare the entropies of a fair coin and a coin that always lands heads.",hint:"Only possible outcomes contribute to the weighted average.",answer:"Each fair-coin outcome has surprise 1 bit, so the average is 1. With certainty the only possible outcome has surprise 0, giving entropy 0."},
      {title:"Choose where to compress first",question:"A telemetry stream emits four equally common symbols. A separate stream emits symbols with frequencies 1/2, 1/4, 1/8, 1/8. Estimate the ideal average bits per symbol for each under an independent-symbol model.",hint:"For the second stream, weight surprises 1, 2, 3, and 3.",answer:"The first stream has entropy 2 bits. The second has $0.5+0.5+0.375+0.375=1.75$ bits, so its skew creates an opportunity to beat a two-bit fixed code. Serial dependence or encoding overhead may change real compression."}
    ]
  },
  "c:cross-entropy": {
    intro:"Suppose real outcomes follow distribution $P$, but your prediction model reports probabilities $Q$. Cross-entropy is the average surprise the model assigns to outcomes drawn from $P$. In classification you can estimate it by averaging negative log probabilities of the observed labels.",
    formula:String.raw`H(P,Q)=-\sum_{x:p(x)>0}p(x)\ln q(x),\qquad \ell(q,y)=-\ln q(y)`,
    example:String.raw`For one observed positive label, a model giving it probability $0.8$ loses $-\ln(0.8)\approx0.223$ nats. If it gives only $0.2$, the loss is about $1.609$. Being confidently wrong costs far more.`,
    takeaway:"The log is applied to the probability of the observed outcome, not to the probability of whichever outcome the model predicted most strongly.",
    practice:[
      {title:"Find the right class",question:"A three-class model reports probabilities (0.1, 0.7, 0.2), but class 3 was observed. What is the loss in natural-log units?",hint:"Read the third entry before taking the log.",answer:String.raw`It is $-\ln(0.2)\approx1.609$, not the loss for the model's highest-probability class.`},
      {title:"Compare tied accuracies",question:"Two models correctly classify two examples. A puts probabilities 0.51 and 0.51 on the correct classes; B puts 0.60 and 0.90. Which wins on mean cross-entropy?",hint:"Accuracy only checks the chosen label; take the mean of two negative log scores.",answer:"A has mean loss about 0.673. B has mean loss about $(0.511+0.105)/2=0.308$, so B wins on these observations. A larger held-out set is needed before drawing a broader conclusion."},
      {title:"Score a soft target",question:"A trained teacher gives a case target probabilities (0.75, 0.25). A new model outputs (0.9, 0.1). What is its soft-target cross-entropy, and can the loss reach zero?",hint:"Both target entries are positive, so weight both negative log scores.",answer:String.raw`The loss is $-0.75\ln(0.9)-0.25\ln(0.1)\approx0.655$ nats. Its minimum is the positive entropy of the teacher, about 0.562 nats, attained by copying the teacher probabilities.`}
    ]
  },
  "c:kl-divergence": {
    intro:"Kullback-Leibler (KL) divergence measures the extra average surprise from using model $Q$ when the outcomes really follow $P$. It compares the model probability with the actual probability at each outcome. The order matters because the expectation is over the first distribution.",
    formula:String.raw`D_{\mathrm{KL}}(P\Vert Q)=\sum_{x:p(x)>0}p(x)\ln\frac{p(x)}{q(x)}\ge0`,
    example:String.raw`If $P=(1,0)$ and $Q=(1/2,1/2)$, the only sampled outcome contributes $\ln 2$ nats. Reversing the order gives infinity: now the evaluated outcomes include one to which the other model assigns probability zero.`,
    takeaway:"KL is not a distance: it need not be symmetric and does not obey a triangle inequality. Lower is better when you compare models with a fixed target distribution.",
    practice:[
      {title:"Check identical models",question:"What is KL divergence when $P=Q$ on every outcome?",hint:"For nonzero probabilities, the ratio inside each log is one.",answer:"Each included term is zero. The divergence is zero, and outcomes impossible under both distributions are omitted."},
      {title:"Detect a missing class",question:"A validation population has P = (0.9, 0.1). A deployed classifier's overall prediction distribution is Q = (1, 0). What is $D_{\\mathrm{KL}}(P\\Vert Q)$, and what would a probability floor change?",hint:"Examine the second class. Its target probability is not zero.",answer:"The divergence is infinite because the model excludes a class that really occurs. A positive floor followed by renormalization makes the value finite; it does not make the model good, and the floor must be part of the reported evaluation rule."}
    ]
  },
  "c:cross-entropy-entropy-kl": {
    intro:"Cross-entropy contains two pieces. Entropy is the uncertainty already in the data. KL divergence is the extra loss for using a different probability model. This is why changing the model can reduce cross-entropy but cannot reduce the data's entropy.",
    formula:String.raw`H(P,Q)=H(P)+D_{\mathrm{KL}}(P\Vert Q)`,
    visual:{kind:"flow",steps:["Measure uncertainty in $P$","Add the mismatch cost from $Q$","Get the average log loss"],caption:"With the same target distribution, only the mismatch term changes when you change the prediction model."},
    example:"For P = (1/2, 1/2), the entropy is 1 bit. If Q assigns both outcomes probability 1/2, cross-entropy is also 1 bit. If Q instead assigns 3/4 and 1/4, cross-entropy is about 1.208 bits, making the extra cost about 0.208 bits.",
    takeaway:"The identity uses the same log base throughout. Cross-entropy across two different populations can change even when one model has not improved.",
    practice:[
      {title:"Recover the extra cost",question:"A fixed data distribution has entropy 0.7 nats; a model has cross-entropy 1.1 nats on it. What is the divergence?",hint:"Subtract the part that comes from the data alone.",answer:"The divergence is $1.1-0.7=0.4$ nats."},
      {title:"Explain a misleading dashboard",question:"A model scores 0.5 nats on one cohort with entropy 0.1 and 0.65 nats on another with entropy 0.55. On which is it closer to the target distribution by KL?",hint:"Compute mismatch separately within each cohort.",answer:"The first mismatch is 0.4 and the second is 0.10 nats. The second cohort is intrinsically harder to predict but the model is closer to its target distribution."}
    ]
  },
  "c:mutual-information": {
    intro:"Mutual information tells you how much knowing one variable reduces uncertainty about another, on average. Unlike correlation it can reflect nonlinear relationships. Think of it as comparing the observed joint probabilities with what you would see if the variables were independent.",
    formula:String.raw`I(X;Y)=D_{\mathrm{KL}}(P_{XY}\Vert P_XP_Y)=H(Y)-H(Y\mid X)`,
    example:"If $X$ is a fair bit and $Y=X$, knowing $X$ removes exactly one bit of uncertainty about $Y$. If $Y$ is instead an independent fair bit, knowing $X$ does not help and mutual information is zero.",
    takeaway:"Information is symmetric, but it does not say which variable causes the other. Estimating it from sparse data can give a misleading positive result even for independent variables.",
    practice:[
      {title:"Learn a complement",question:"If $X$ is a fair bit and $Y=1-X$, what is the mutual information in bits?",hint:"A negative relationship can still remove all uncertainty.",answer:"The initial entropy of $Y$ is one bit. Knowing $X$ tells you $Y$ exactly, leaving zero conditional entropy, so mutual information is one bit."},
      {title:"Spot missed nonlinear signal",question:"A feature X is equally likely to be -1, 0, or 1, and a label is $Y=X^2$. Is their covariance zero? Does that make X useless for predicting Y?",hint:"The positive and negative values cancel in $E[XY]$, but each X still determines its label.",answer:String.raw`The covariance is zero because $E[X]=E[XY]=0$. Yet $H(Y\mid X)=0$, so their information is $H(Y)\approx0.918$ bits. A correlation-only filter would miss the signal.`}
    ]
  },
  "c:perplexity-of-language-models": {
    intro:"Perplexity is the exponential of a language model's average negative log probability per observed token. It behaves like an effective number of equally probable options. A model that puts probability one-quarter on each actual next token has perplexity 4.",
    formula:String.raw`\operatorname{PPL}=\exp\!\left(-\frac1T\sum_{t=1}^{T}\ln p(x_t\mid x_{<t})\right)`,
    example:"For two correct-token probabilities $1/2$ and $1/8$, the product is $1/16$. Its geometric mean per token is $1/4$, so perplexity is 4. Averaging the probabilities first would produce a different and incorrect value.",
    takeaway:"Compare perplexities measured with the same tokenization, data, masking and averaging conventions. Splitting the same text into different numbers of tokens changes the meaning of a per-token score.",
    practice:[
      {title:"Convert bits to perplexity",question:"The mean negative base-2 log probability is 3 bits per token. What is the perplexity?",hint:"Exponentiate using the same base as the log.",answer:"It is $2^3=8$."},
      {title:"Aggregate batches correctly",question:"A batch of 10 evaluated tokens has mean loss 1 nat; another of 30 has mean loss 2 nats. What single perplexity should you report?",hint:"Weight losses by token count, then exponentiate once.",answer:String.raw`Mean loss is $(10(1)+30(2))/40=1.75$ nats. Perplexity is $e^{1.75}\approx5.75$. Averaging the two batch perplexities would not reproduce the corpus loss.`}
    ]
  },
  "c:jensen-s-inequality": {
    intro:"For a convex curve like a bowl, the value at an average input is no larger than the average of the individual values. For a concave curve, the inequality reverses. This is why averaging before taking a log generally differs from averaging after it.",
    formula:String.raw`f\bigl(\mathbb E[X]\bigr)\le\mathbb E[f(X)]\quad\text{for convex }f`,
    visual:{kind:"plot",x:"input x",y:"function value",series:[{label:"$f(x)=x^2$",points:[[-1,1],[-.75,.5625],[-.5,.25],[-.25,.0625],[0,0],[.25,.0625],[.5,.25],[.75,.5625],[1,1]]},{label:"Line between endpoints",points:[[-1,1],[1,1]]}],caption:"At the mean input 0, the bowl is below the line connecting the two outcomes. The height on the line is the mean output."},
    example:String.raw`Let $X$ be equally likely to be 1 or 3. Squaring the mean gives $2^2=4$. The mean of the squares is $(1+9)/2=5$. The gap is the variance, $\mathbb E[X^2]-(\mathbb E[X])^2=1$.`,
    takeaway:"Check the curvature and where the inputs lie. The log is concave on positive values; minus log is convex there.",
    practice:[
      {title:"Put the larger side first",question:String.raw`For a positive variable $X$, which is larger, $\ln\mathbb E[X]$ or $\mathbb E[\ln X]$?`,hint:"The natural log curves downward.",answer:String.raw`Concavity gives $\ln\mathbb E[X]\ge\mathbb E[\ln X]$ when the quantities exist. They agree if X is constant.`},
      {title:"Distinguish an ensemble from its members",question:"For one observed label, models assign probabilities 0.2 and 0.8. Compare the ensemble log loss from averaging probabilities to the average of the individual log losses.",hint:"Apply the convex function minus log to the mean of the two probabilities.",answer:"The ensemble uses 0.5, so loss is about 0.693 nats. The model losses average to $(1.609+0.223)/2=0.916$ nats. The ensemble improves on the average, not necessarily on the best individual model."}
    ]
  },
  "c:floating-point-representation": {
    intro:"A binary float stores a sign, a scale, and a fixed number of significant binary digits. Think of scientific notation, but with powers of two. Between representable numbers Python and other numeric systems must round, and the spacing grows for larger magnitudes.",
    formula:String.raw`x=(-1)^s\,m\,2^e\quad\text{for a finite normal binary float}`,
    example:"The decimal fraction 0.5 is $2^{-1}$ and fits exactly. The fraction 0.1 has an infinite binary expansion, just as 1/3 repeats in decimal. This is why the sum of binary64 0.1 and 0.2 is not exactly the stored binary64 value nearest decimal 0.3.",
    takeaway:"Use a tolerance for expected rounding and consider integer units or decimal arithmetic when decimal quantities must be exact. Do not assume that all decimal fractions have the same representation error.",
    practice:[
      {title:"Find the exact fraction",question:"Which of 1/8 and 1/10 is exactly representable by a finite binary expansion?",hint:"Reduce the fraction and ask whether its denominator is a power of two.",answer:"1/8 is $2^{-3}$, so it is exact. 1/10 has a factor of five in the denominator, so its binary expansion repeats."},
      {title:"Choose a representation for money",question:"A billing service adds 0.10 for every request. It must match the exact total in cents. What representation would you choose instead of binary64 and why?",hint:"Consider whether the smallest billable unit can be a whole number.",answer:"Accumulate integer cents (10 per request), with a suitable bound on the total. This entirely avoids fractional binary rounding for this rule. If the service accepts fractional cents, define rounding rules and consider decimal arithmetic."}
    ]
  },
  "c:machine-epsilon-overflow-and-underflow": {
    intro:"A float has limits on both precision and magnitude. Machine epsilon is often the gap from one to the next representable float above it. Overflow is an out-of-range large result. Very small results can first become subnormal, with reduced precision, and eventually round to zero.",
    formula:String.raw`\varepsilon_{\mathrm{binary64}}=2^{-52},\qquad \text{smallest positive normal}=2^{-1022}`,
    example:"Around 1, adding $2^{-52}$ reaches the next larger binary64 value. Adding $2^{-54}$ is too small to reach it under rounding to nearest. That does not mean $2^{-54}$ cannot be stored on its own.",
    takeaway:"Epsilon is not the smallest positive value, and it is not a universal tolerance. Use scale-aware comparisons and avoid intermediate results outside the dtype's range.",
    practice:[
      {title:"Separate scale and precision",question:"Can binary64 store $2^{-54}$ even though adding it to 1 rounds back to 1?",hint:"Compare spacing near 1 with the available exponent range.",answer:"Yes. As a power of two within the normal range it is exactly representable. The sum rounds because the gap between floats near 1 is larger."},
      {title:"Rescue an underflow-prone likelihood",question:"A model multiplies a probability of 0.01 for each of 200 independent events. Why might the result be zero in binary64, and what should be stored instead?",hint:"The mathematical result is $10^{-400}$; adding logs avoids creating it.",answer:String.raw`The product is smaller than binary64's smallest positive value. Store the log likelihood $200\ln(0.01)\approx-921.03$ and do comparisons in log space. Exponentiating that score back may still underflow.`}
    ]
  },
  "c:bfloat16-float16-and-8-bit-formats": {
    intro:"Low-precision formats use fewer bits, often saving memory and bandwidth. Float16 uses five exponent bits and ten stored fraction bits; bfloat16 uses eight exponent bits and seven fraction bits. More exponent bits give more range, while more fraction bits give finer spacing within a range.",
    formula:String.raw`\begin{array}{c|ccc}\text{Format}&\text{Sign}&\text{Exponent}&\text{Fraction}\\\mathrm{FP16}&1&5&10\\\mathrm{BF16}&1&8&7\\\mathrm{E4M3}&1&4&3\\\mathrm{E5M2}&1&5&2\end{array}`,
    example:"The number 100,000 exceeds the largest finite IEEE float16 value, 65,504, while bfloat16 can represent a rounded value of that size. FP8 variants make a more extreme trade-off. In practice FP8 often needs scaling and a wider type for accumulation.",
    takeaway:"Not every 8-bit representation is the same. FP8 format variants reserve special encodings differently, and int8 quantization uses a separate scale rather than per-value exponent bits.",
    practice:[
      {title:"Trade range for spacing",question:"Which has finer spacing near 1, float16 or bfloat16? Which handles larger magnitudes?",hint:"Inspect the fraction-bit count for spacing, and the exponent-bit count for range.",answer:"Float16 has finer spacing near 1 because it has ten fraction bits. Bfloat16 has the larger range because it has eight exponent bits."},
      {title:"Choose what to accumulate in",question:"An inference accelerator stores activations in FP8. Why might its 4,096-term dot products use a wider accumulator even when the final tensor is stored in FP8?",hint:"A sum must combine many small contributions and can grow larger than any single input.",answer:"A wider accumulator reduces repeated rounding and overflow risk while adding the products. Separately scale and round the final result for storage. Casting everything up after accumulating cannot recover information already lost."}
    ]
  },
  "c:the-log-sum-exp-trick": {
    intro:"Log-sum-exp combines values already in log space. Directly exponentiating a large input can overflow even when the final log should be perfectly manageable. Subtract the largest input before exponentiating, then add it back after taking the log.",
    formula:String.raw`\ln\sum_i e^{x_i}=m+\ln\sum_i e^{x_i-m},\qquad m=\max_i x_i`,
    visual:{kind:"flow",steps:["Find the largest input $m$","Exponentiate only shifted values","Take log of sum; add back $m$"],caption:"Every shifted exponent is nonpositive, and at least one exponential equals one when the maximum is finite."},
    example:String.raw`For inputs 1000 and 1001, use $m=1001$. The result is $1001+\ln(e^{-1}+1)\approx1001.3133$. Neither exponential in the shifted sum is large.`,
    takeaway:"If every input is negative infinity, the mathematical result is negative infinity; blindly shifting then subtracts infinity from itself. Use a library implementation or handle that case explicitly.",
    practice:[
      {title:"Combine equally weighted logs",question:"Compute log-sum-exp of [1000, 1000] without exponentiating 1000.",hint:"Both shifted exponentials are exactly one.",answer:String.raw`It is $1000+\ln 2\approx1000.6931$.`},
      {title:"Normalize two log weights",question:"A model produces log weights -1200 and -1202. What normalized weight belongs to the first?",hint:"Shift both by the larger log weight. The two weights are then proportional to $1$ and $e^{-2}$.",answer:String.raw`Divide 1 by $1+e^{-2}$ to get about 0.881. Direct exponentiation may round both raw weights to zero, making naive normalization undefined.`}
    ]
  },
  "c:stable-softmax-and-cross-entropy": {
    intro:"Softmax turns a list of scores into a probability distribution. Adding the same constant to every score multiplies numerator and denominator by the same factor, so probabilities do not change. That lets you shift the largest score to zero before exponentiating.",
    formula:String.raw`p_i=\frac{e^{z_i-m}}{\sum_j e^{z_j-m}},\qquad \ell_y=\ln\sum_j e^{z_j-m}-(z_y-m),\quad m=\max_j z_j`,
    example:String.raw`For scores $[1000,999]$, shifting gives $[0,-1]$, and the first class has probability about 0.731. If the label is class two, the loss is $\ln(1+e^{-1})+1\approx1.313$. This never needs $e^{1000}$.`,
    takeaway:"Use a logits-based cross-entropy rather than taking a log of already-rounded probabilities. Use the class axis for normalization and define what should happen when a masked row has no valid class.",
    practice:[
      {title:"Shift before computing",question:"Compare softmax for scores (2, 0) and (102, 100).",hint:"Subtract the maximum in each case and compare resulting pairs.",answer:"Both shift to (0, -2), so both assign about 0.881 and 0.119 to the two classes."},
      {title:"Handle a very wrong prediction",question:"Scores are (0, -1000) and class two is correct. A probability-based calculation gives infinity after rounding. What should stable cross-entropy give approximately?",hint:"The largest score is zero and the exponential of -1000 contributes negligibly.",answer:"The log of the shifted sum is approximately zero. Subtracting the correct score, -1000, yields a finite loss of approximately 1000 nats."},
      {title:"Catch a batched normalization bug",question:"Two independent examples have score rows (1000, 999) and (-1000, -1000). A program subtracts a single global maximum and then normalizes each row. What can fail even though it used a maximum shift?",hint:"Look at the two shifted scores in the second row. At least one exponent must equal one in each row.",answer:"The second row becomes (-2000, -2000), both exponentials may underflow to zero, and the division becomes 0/0. Use a separate maximum per example along the class axis so the second row shifts to (0, 0) and produces (0.5, 0.5)."}
    ]
  },
  "c:catastrophic-cancellation": {
    intro:"Subtracting nearly equal values removes their common leading digits. If the inputs were rounded, the few digits left can largely describe the rounding error rather than the quantity you wanted. This loss of relative accuracy is called catastrophic cancellation.",
    formula:String.raw`\sqrt{x+1}-\sqrt{x}=\frac{1}{\sqrt{x+1}+\sqrt{x}}\quad(x\ge0)`,
    example:"For a very large $x$, the two square roots appear almost identical at working precision. The rewritten form comes from multiplying by their sum, and avoids subtracting them. At $x=10^{16}$ the true difference is about $5$ times $10^{-9}$ even if a naive calculation returns zero.",
    takeaway:"Choose a numerically stable algebraic form. It can help more than increasing precision. Specialized functions such as log1p and expm1 avoid common cancellation patterns.",
    practice:[
      {title:"Rewrite a difference of squares",question:"Express $a^2-b^2$ so it does not subtract two large squared numbers directly.",hint:"Factor the expression.",answer:"Use $(a-b)(a+b)$. This avoids rounding both large squares before subtracting them. It cannot restore accuracy if the original measurements of a and b were already inadequate."},
      {title:"Fix a streaming variance calculation",question:String.raw`A feature is near $10^9$ with spread near 1. A program estimates variance as $E[X^2]-E[X]^2$ and sometimes gets a negative answer. What would you change?`,hint:"Both terms are near $10^{18}$, and their mathematical difference is small.",answer:"Use a centered two-pass variance, or a stable online update such as Welford's method when streaming. This avoids subtracting two rounded raw moments with nearly all their significant digits in common."}
    ]
  },
  "c:conditioning-and-numerical-stability": {
    intro:"Conditioning is a property of the problem: do small changes in input cause large changes in its exact answer? Stability is about the algorithm: does its finite-precision calculation add much error? Even a good algorithm cannot always give a precise answer when the problem magnifies small data uncertainty.",
    formula:String.raw`\kappa_2(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}\quad\text{for a nonsingular square matrix}`,
    example:String.raw`With $A=\operatorname{diag}(1,10^{-6})$, solving $Ax=b$ divides the second component by $10^{-6}$. A perturbation of $10^{-6}$ in that component becomes a change of 1 in the answer. The two-norm condition number is $10^6$.`,
    takeaway:"Do not confuse a small residual with an accurate solution for an ill-conditioned system. Consider rescaling units, using a suitable numerical method, and revisiting whether the input can support the desired precision.",
    practice:[
      {title:"Diagnose a diagonal system",question:"For diagonal entries 2 and 0.02, what is the two-norm condition number?",hint:"The singular values of a diagonal matrix are the magnitudes of its diagonal entries.",answer:"It is $2/0.02=100$. The smaller diagonal entry is the sensitive direction."},
      {title:"Choose a regression solver",question:"Two input features are almost duplicates. Why might solving least squares with QR or SVD be preferable to forming the normal equations?",hint:"The singular values of the design matrix become squared eigenvalues in the Gram matrix.",answer:String.raw`For full column rank, $\kappa_2(A^{\mathsf T}A)=\kappa_2(A)^2$. QR or SVD avoids forming this squared-condition system. Nearly duplicated features can still make individual coefficients uncertain; the solver reduces avoidable numerical error, not underlying uncertainty.`}
    ]
  },
  "c:vectorisation-and-broadcasting-for-speed": {
    intro:"Vectorisation expresses the same operation on many items at once, so a library can loop in compiled code. Broadcasting lets size-one dimensions act as if repeated without explicitly building copies. Compare shapes from the right; corresponding dimensions must be equal or one of them must be one.",
    formula:String.raw`X\in\mathbb R^{n\times d},\quad \mu\in\mathbb R^d,\qquad Y_{ij}=X_{ij}-\mu_j`,
    visual:{kind:"flow",steps:["Start with a matrix $(n,d)$","Align $d$ feature means with columns","Subtract to keep shape $(n,d)$"],caption:"The mean vector is reused across rows without copying it into an equally large input matrix."},
    example:"A two-row, three-column tensor with rows (2, 5, 8) and (4, 9, 16) has column means (3, 7, 12). Broadcasting subtraction gives rows (-1, -2, -4) and (1, 2, 4). A length-three mean lines up with the last dimension.",
    takeaway:"Broadcast inputs can be cheap, but the result may still be huge. Check shapes and allocation sizes before building a pairwise tensor.",
    practice:[
      {title:"Align the dimensions",question:"How should you shape a weight per row to multiply a (4, 3) array elementwise by four weights?",hint:"Use a length-four dimension for rows and a size-one dimension for columns.",answer:"Reshape the weights to (4, 1). The 1 can broadcast over the three columns. A plain shape (4,) tries to match the last axis, which has size 3."},
      {title:"Budget pairwise distance memory",question:"You broadcast 10,000 queries against 10,000 reference vectors of width 256, then take norms. How big is the raw difference tensor in float32, and how can you avoid it?",hint:"Multiply both collection sizes, feature width, and four bytes per element.",answer:"The tensor would hold 25.6 billion values, or 102.4 GB decimal. Compute blocks or use squared norms and a matrix multiply to get pairwise scores without the width-sized difference tensor; you may still need to block the pairwise score matrix."}
    ]
  },
  "c:neurons-as-linear-maps-plus-nonlinearities": {
    intro:"A neuron starts with a weighted sum of its inputs and adds a bias, a constant offset. An activation then changes that score. The weighted sum picks out a direction in the input space; the activation lets the network represent patterns beyond a single straight-line rule.",
    formula:String.raw`z=w^{\mathsf T}x+b,\qquad a=\phi(z),\qquad \operatorname{ReLU}(z)=\max(0,z)`,
    visual:{kind:"flow",steps:["Weight and add the inputs","Add bias $b$","Apply activation"],caption:"The bias moves the activation threshold without changing the feature weights."},
    example:"For inputs (2, 1), weights (3, -4), and bias -1, the score is $6-4-1=1$. A ReLU returns 1. With bias -3 the score would be -1 and ReLU would return 0.",
    takeaway:"The map is strictly linear only when the bias is zero; with a bias it is affine. Stacking affine layers without nonlinearities still gives one affine map.",
    practice:[
      {title:"Compute one neuron",question:"Use $x=(3,2)$, $w=(1,-2)$, bias 0, and ReLU. What is the output?",hint:"Compute the score before taking the maximum.",answer:"The score is $3-4=-1$. ReLU outputs 0."},
      {title:"Diagnose an architecture without activations",question:"A network uses three affine layers without any nonlinearities. Could it represent XOR on binary inputs with a single threshold at the end?",hint:"Compose the layers first. XOR puts the positive points on opposite corners of a square.",answer:"No. Composing affine maps yields one affine map, and thresholding it gives one straight decision boundary in two dimensions. No line separates the two XOR-positive corners from both negative corners."}
    ]
  },
  "c:universal-approximation-intuition": {
    intro:"A ReLU makes a hinge: zero before its threshold and a line after it. Combining many such hinges lets you bend a piecewise linear curve many times. More generally, suitable networks can approximate continuous functions on compact domains to any requested accuracy if they have enough capacity.",
    formula:String.raw`s(x)=a+bx+\sum_{k=1}^K c_k\max(0,x-t_k)`,
    visual:{kind:"plot",x:"input x",y:"output",series:[{label:"Two added hinges",points:[[-1,0],[0,0],[1,1],[2,1],[3,1]]}],caption:"The first hinge turns the slope on at zero. The second changes the slope back to zero at one."},
    example:String.raw`The function $\max(0,x)-\max(0,x-1)$ is zero before 0, climbs with slope 1 between 0 and 1, then stays at 1. Each hinge changes the slope only after its threshold.`,
    takeaway:"Existence is not a training guarantee or a bound on the number of examples needed. The approximation is promised on the chosen domain, not for arbitrary extrapolation.",
    practice:[
      {title:"Read a hinge function",question:String.raw`Evaluate $2\max(0,x-1)$ at $x=0$, $1$, and $3$.`,hint:"The slope becomes 2 only after x crosses one.",answer:"At 0 and 1 the output is 0; at 3 it is 4."},
      {title:"Build a saturation unit",question:"An actuator should output 0 below input 0, rise with slope 2 until input 1, and stay at output 2 afterward. Express that rule with two hinges. Would a universal approximation result guarantee extrapolation outside the training range?",hint:"Add one hinge at 0 to turn the slope on, then another at 1 to cancel it.",answer:String.raw`Use $2\max(0,x)-2\max(0,x-1)$. This specific design extrapolates by construction. A general approximation theorem only promises existence on its stated domain; it does not ensure a trained model learns that behavior.`}
    ]
  },
  "c:weight-initialisation-and-variance-propagation": {
    intro:"If every layer multiplies signal size by a large factor, deep networks can become unstable before training. Initialization sets the scale of random weights so typical signals stay usable. Fan-in is the number of inputs entering a unit. Under simplifying independence and zero-mean assumptions, fan-in times weight variance controls the preactivation variance.",
    formula:String.raw`\operatorname{Var}(z)\approx n_{\mathrm{in}}\operatorname{Var}(w)\operatorname{Var}(x),\qquad \operatorname{Var}(w)_{\mathrm{He}}\approx\frac{2}{n_{\mathrm{in}}}`,
    example:String.raw`For 100 inputs with variance 1, weights of variance $0.02$ give preactivation variance about 2. Under symmetric inputs a ReLU keeps roughly half the second moment, motivating the factor of 2. Xavier initialization instead balances input and output widths, often using $2/(n_{\mathrm{in}}+n_{\mathrm{out}})$.`,
    takeaway:"The half-factor concerns the second moment, not exact post-ReLU variance. Real networks violate the simplifying assumptions; check activation and gradient scales in practice.",
    practice:[
      {title:"Find a starting scale",question:"A ReLU layer has fan-in 200. What variance and standard deviation does the He fan-in rule give?",hint:"Divide 2 by 200, then take the square root.",answer:"Variance is 0.01 and standard deviation is 0.1."},
      {title:"Diagnose a width change",question:"A layer's fan-in rises from 128 to 512 but the weight variance is fixed. What happens to approximate preactivation variance? How do you compensate?",hint:"The number of independent terms multiplies the total variance.",answer:"The variance grows by a factor of four under the stated assumptions. Divide weight variance by four, or halve the standard deviation, to keep the original scale."}
    ]
  },
  "c:vanishing-and-exploding-gradients": {
    intro:"Backpropagation multiplies derivatives along a path through layers or time steps. Many factors with magnitude below one can make the signal nearly zero, so early layers learn slowly. Many factors above one can make it huge, causing unstable updates.",
    formula:String.raw`\frac{\partial L}{\partial x_0}=\frac{\partial L}{\partial x_T}\prod_{t=1}^{T}\frac{\partial x_t}{\partial x_{t-1}}\quad\text{for a scalar chain}`,
    visual:{kind:"plot",x:"number of factors",y:"gradient multiplier",series:[{label:"Each factor 0.7",points:[[0,1],[2,.49],[4,.2401],[6,.11765],[8,.05765],[10,.02825]]},{label:"Each factor 1.2",points:[[0,1],[2,1.44],[4,2.0736],[6,2.986],[8,4.300],[10,6.192]]}],caption:"After ten multiplications, small differences in each local factor have compounded into very different gradient sizes."},
    example:String.raw`Ten scalar multipliers of $0.5$ shrink a gradient by $2^{-10}\approx0.001$. Ten factors of 2 amplify it by about a thousand. With matrices, different directions can grow and shrink differently.`,
    takeaway:"Clipping can limit the size of an exploding gradient but cannot restore a vanished one. Initialization, normalization, residual paths and activation choices address different causes.",
    practice:[
      {title:"Follow a four-layer chain",question:"An output gradient is 1. Four local derivatives are 0.1. What reaches the input?",hint:"Multiply all four factors.",answer:"It is $0.1^4=0.0001$, a much smaller update signal."},
      {title:"Choose a diagnostic and remedy",question:"Training occasionally diverges when gradient norms spike, while earlier layers also have consistently tiny norms. Would global norm clipping solve both?",hint:"Clipping only rescales gradients when the overall norm exceeds a threshold.",answer:"Clipping can limit global spikes, but it cannot make the early gradient larger and may shrink it further on clipped steps. Inspect per-layer norms and check activation saturation, initialization, or missing residual connections separately."}
    ]
  },
  "c:normalisation-layers-batch-norm-and-layer-norm": {
    intro:"Normalization subtracts a mean and divides by a scale, then can learn a new gain and bias. Batch norm in a matrix of examples normalizes each feature using statistics across examples. Layer norm normalizes selected feature dimensions inside each example or token.",
    formula:String.raw`\widehat x=\frac{x-\mu}{\sqrt{\sigma^2+\varepsilon}},\qquad y=\gamma\widehat x+\beta`,
    example:"Take rows (1, 3) and (5, 7). Batch norm's column means are 3 and 5, while layer norm's row means are 2 and 6. With no learned shift or scaling and ignoring epsilon, the first row becomes (-1, -1) under batch norm and (-1, 1) under layer norm.",
    takeaway:"The reduction axes define the operation. Batch norm commonly uses running statistics at inference; layer norm keeps using the current input, not a stored population average.",
    practice:[
      {title:"Identify the layer norm axes",question:"A transformer activation is shape (batch, tokens, features). Which dimension does a typical layer norm over hidden states reduce?",hint:"Each token gets its own mean and spread.",answer:"Reduce over features only. Each batch-token pair supplies a separate set of hidden values."},
      {title:"Debug single-example serving",question:"A batch-normalized model behaves differently when one request is served alone versus in a group. What training/inference mistake would you check first?",hint:"Ask whether the forward pass is using the current serving batch to estimate statistics.",answer:"Check that the model is in evaluation mode and the layer was configured to track and use running statistics. In training mode other examples change the normalization, so an identical request may produce different outputs."}
    ]
  },
  "c:residual-connections-as-gradient-highways": {
    intro:"A residual block adds its input to the result of a transformation. Instead of learning the full next representation from scratch, the branch can learn a correction. The shortcut also gives gradients a direct path around the branch.",
    formula:String.raw`y=x+F(x),\qquad \frac{\partial y}{\partial x}=I+J_F(x)`,
    visual:{kind:"flow",steps:["Keep an identity copy of the input","Compute the residual branch $F(x)$","Add the two paths"],caption:"The addition gives the derivative an identity term even when the branch derivative is small."},
    example:"For a scalar branch $F(x)=0.05x$, the direct branch alone has derivative 0.05. The residual block has derivative 1.05. A gradient can therefore survive this nearly flat branch instead of having to pass through only 0.05.",
    takeaway:"The identity term does not guarantee a fixed gradient magnitude. Branches can amplify or cancel the direct path. The tensors must match for addition, or the shortcut needs a projection.",
    practice:[
      {title:"Differentiate two paths",question:"For $F(x)=x^2$, what is the derivative of the block at $x=2$?",hint:"Differentiate the identity path and branch separately, then add.",answer:"The derivative is $1+2x=5$ at 2."},
      {title:"Handle a channel-width change",question:"A block takes 64 features and its main branch returns 128. How could it keep a shortcut? Does the shortcut still have identity derivative?",hint:"The addends must have the same width.",answer:"Map the input through a 64-to-128 projection before adding it, for example with a linear layer. The shortcut derivative is then the projection matrix, not an identity matrix."}
    ]
  },
  "c:convolution-as-a-structured-linear-map": {
    intro:"A convolution layer slides a small filter across an input. Each output multiplies the local values by the same weights and adds them, so the operation is linear before any bias or activation. Deep learning libraries typically implement cross-correlation: the filter is not reversed.",
    formula:String.raw`y_i=\sum_{j=0}^{k-1} w_jx_{i+j}\quad\text{for stride 1 and no padding}`,
    visual:{kind:"flow",steps:["Select a local window","Multiply it by shared filter weights","Slide and repeat"],caption:"Each row of the equivalent matrix places the same weights at different input positions."},
    example:"For input (2, 5, 7) and filter (1, -1), the two windows produce $2-5=-3$ and $5-7=-2$. The equivalent matrix has rows (1, -1, 0) and (0, 1, -1), so it uses only two independently learned weights.",
    takeaway:"Padding and stride change which windows are used and the output shape. A convolution shares weights but not all possible inputs see identical boundaries.",
    practice:[
      {title:"Slide a filter by hand",question:"For input (1, 2, 4, 8) and filter (1, 1), give the valid stride-1 outputs.",hint:"Sum each pair of neighbors.",answer:"The three outputs are (3, 6, 12)."},
      {title:"Explain parameter savings",question:"A length-100 single-channel signal is filtered to length 98 using a valid, stride-1 filter of length 3. Without biases, compare parameters with an unrestricted dense map to length 98.",hint:"The dense map learns each output-input pair, while the filter repeats its weights.",answer:"The convolution learns 3 weights. A dense map learns $98(100)=9800$. This savings comes with a strong assumption: neighboring positions should be processed with the same local rule."}
    ]
  },
  "c:scaled-dot-product-attention": {
    intro:"Attention makes each output a weighted mixture of values. A query describes what a position seeks, and keys describe what each candidate position offers. Dot products score the matches. Softmax normalizes those scores per query so the weights sum to one.",
    formula:String.raw`\operatorname{Attention}(Q,K,V)=\operatorname{softmax}_{\mathrm{keys}}\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    visual:{kind:"flow",steps:["Compare each query with the keys","Scale, mask and normalize scores","Use weights to mix values"],caption:"The mask can exclude unavailable tokens before the weights are normalized."},
    example:String.raw`For $d_k=1$, one query 1 and keys (1, 0) give scores (1, 0). The weights are about (0.731, 0.269). Values (10, 0) then produce output about 7.31. Without scaling, dot-product spread tends to grow with key width, which can saturate softmax.`,
    takeaway:"Normalize over keys, not queries. A mask belongs before softmax, and a fully masked row needs explicitly defined behavior.",
    practice:[
      {title:"Find the output shape",question:"There are 3 queries, 5 keys, and each value has width 7. What are the score and output shapes for one head?",hint:"There is a score for each query-key pair and a value mixture per query.",answer:"Scores have shape (3, 5). Multiplying the normalized score matrix by values of shape (5, 7) gives output (3, 7)."},
      {title:"Catch a causal training bug",question:"At sequence index 2 (zero-based), a decoder's attention considers keys at indices 0 through 4. Which should be masked, and should masking happen before or after softmax?",hint:"A decoder must not use future tokens to predict the next one.",answer:"Mask indices 3 and 4 before softmax so their probability becomes zero and the permitted weights sum to one. Zeroing them only afterward generally leaves the allowed weights with a smaller total."},
      {title:"Budget long-context attention",question:"A single head at 8,192 query tokens and 8,192 key tokens stores its full score matrix in two-byte values. What is the memory cost, and what happens if you double the sequence length?",hint:"There is one score per query-key pair. Use 1 MiB = 1,048,576 bytes.",answer:"There are 67,108,864 scores, requiring 128 MiB before other tensors or overhead. Doubling both dimensions quadruples this to 512 MiB. A tiled fused kernel can avoid materializing the full score matrix while computing the same attention operation."}
    ]
  },
  "c:positional-encodings-and-rotary-embeddings": {
    intro:"Self-attention needs information about token order. Absolute positional encodings can add a pattern that depends on each index. Rotary position embeddings, called RoPE, instead rotate pairs of query and key coordinates by position-dependent angles, using different frequencies for different pairs.",
    formula:String.raw`(R_iq)^{\mathsf T}(R_jk)=q^{\mathsf T}R_{j-i}k\quad\text{for the same rotation frequency}`,
    example:"On one coordinate pair, let the query and key originally point along the same unit vector. If their rotations differ by 90 degrees, the dot product becomes zero. If both rotate together by the same angle, it stays one. The angle difference is tied to the distance between positions.",
    takeaway:"RoPE gives attention scores a relative-position dependence; it does not magically guarantee good behavior beyond the positions a model saw in training.",
    practice:[
      {title:"Shift both positions",question:"At one rotary frequency a query is at position 4 and a key at 7. If both are moved 10 places with their original content vectors unchanged, does the dot product change?",hint:"The angle difference depends on $j-i$.",answer:"No. Both relative offsets are 3, so the dot product for that pair is the same."},
      {title:"Diagnose a KV cache mismatch",question:"A decoder reuses keys cached from positions 0 through 19. The next query accidentally uses rotary position 0 instead of 20. What breaks?",hint:"The stored keys already encode their original indices.",answer:"The query now measures the wrong relative offsets to all cached keys. Keep query positions and cached key positions in the same coordinate system, including after batching or cache changes."}
    ]
  },
  "c:low-rank-adaptation-lora": {
    intro:"Low-rank adaptation (LoRA) freezes a model's existing weight matrix and learns a smaller update as the product of two thin matrices. Their shared width, the rank budget, limits how many independent directions the update can use. The original matrix can still be full rank.",
    formula:String.raw`W'=W+\frac{\alpha}{r}BA,\quad B\in\mathbb R^{d_{\mathrm{out}}\times r},\quad A\in\mathbb R^{r\times d_{\mathrm{in}}}`,
    visual:{kind:"flow",steps:["Keep the original weight path","Map input down to rank $r$ and back up","Add the scaled update"],caption:"The narrow intermediate dimension controls the parameter and capacity trade-off."},
    example:"For a 1024-by-1024 square weight with rank 8, the two factors learn $8(1024+1024)=16,384$ weights instead of 1,048,576. The matrix produced by their product still has the same output shape as the original.",
    takeaway:"The limit is on the update, not on the final adapted layer. A larger rank gives more flexibility at greater memory cost; smaller is not always adequate.",
    practice:[
      {title:"Count adapter weights",question:"An input width is 512, output width is 256, and rank is 4. What are the two factor shapes and the number of adapter weights?",hint:"The update must map width 512 to width 256 through four intermediate coordinates.",answer:"A has shape (4, 512) and B has shape (256, 4). Their total is $4(512+256)=3072$ weights, before any extra trainable terms."},
      {title:"Deploy several customer adapters",question:"You serve a shared base model with a different adapter per customer. What is the trade-off between merging each adapter into a separate copy and applying adapters at runtime?",hint:"A merge turns the sum into one weight matrix but binds it to one adapter.",answer:"A merged copy can use an ordinary forward pass without separate adapter operations, but storing one complete model per customer is expensive. Keeping the base shared and selecting factors at runtime saves storage and supports switching, with extra compute or batching complexity. Verify merge equivalence in the precision used."}
    ]
  }
});
