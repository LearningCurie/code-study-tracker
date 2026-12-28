Object.assign(window.MATH_LESSONS, {
  "iq:coin-patterns-hth-versus-hht": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Markov chains · first-step analysis",
    where: "Typical of quant trading interviews (Jane Street, SIG, Optiver, Citadel)",
    question: "A fair coin is flipped repeatedly. (a) What is the expected number of flips until the pattern HHT first appears? Until HTH first appears? (b) If you watch for both patterns at once, what is the probability that HHT appears before HTH? Many candidates expect equal answers because each pattern has probability $1/8$ at any position; explain precisely why that intuition fails.",
    hints: [
      "Track only the progress that matters: the longest suffix of the flips so far that is also a prefix of the target pattern. That gives a small Markov chain.",
      String.raw`Write one equation per state with first-step analysis: $E_s=1+\tfrac12E_{s_H}+\tfrac12E_{s_T}$. Watch where a failed flip sends you. Does it reset you to the start, or leave useful progress behind?`
    ],
    solution: [
      String.raw`States for HHT: $\varnothing$ (no progress), H, HH. From HH, a T finishes and an H leaves you at HH, because the last two flips are still HH. From H, an H moves to HH and a T resets to $\varnothing$. From $\varnothing$, an H moves to H and a T stays.`,
      String.raw`Solve from the end: $E_{HH}=1+\tfrac12\cdot0+\tfrac12E_{HH}$, so $E_{HH}=2$. Next, $E_H=1+\tfrac12E_{HH}+\tfrac12E_\varnothing=2+\tfrac12E_\varnothing$. Finally, $E_\varnothing=1+\tfrac12E_H+\tfrac12E_\varnothing$ gives $E_\varnothing=2+E_H=4+\tfrac12E_\varnothing$, so $E_\varnothing=8$.`,
      String.raw`States for HTH: $\varnothing$, H, HT. From HT, an H finishes, but a T leaves "HTT", whose useful suffix is empty, so you reset to $\varnothing$. From H, a T moves to HT and an H stays at H.`,
      String.raw`Equations: $E_{HT}=1+\tfrac12E_\varnothing$, $E_H=1+\tfrac12E_{HT}+\tfrac12E_H$ (so $E_H=2+E_{HT}$), and $E_\varnothing=1+\tfrac12E_H+\tfrac12E_\varnothing$ (so $E_\varnothing=2+E_H$). Substituting gives $E_\varnothing=4+1+\tfrac12E_\varnothing$, hence $E_\varnothing=10$.`,
      String.raw`Why they differ: HTH overlaps itself, since its last H can be the first H of the next copy. Occurrences therefore clump together. Both patterns occur at the same long-run rate of $1/8$ per position, but clumped occurrences leave longer gaps between clumps. Conway's rule makes this exact: $E=\sum 2^k$ over every $k$ where the length-$k$ prefix equals the length-$k$ suffix. HTH matches at $k=1$ and $k=3$, giving $2+8=10$. HHT matches only at $k=3$, giving $8$.`,
      String.raw`(b) The race. Once you reach HH, HHT must win: further H's keep you at HH, and the first T completes HHT before HTH can form. From HT, an H completes HTH and a T resets. Let $p_s$ be the probability that HHT wins from state $s$. Then $p_{HH}=1$, $p_{HT}=\tfrac12\cdot0+\tfrac12p_\varnothing$ and $p_\varnothing=p_H$, because tails at the start change nothing.`,
      String.raw`From H: $p_H=\tfrac12p_{HH}+\tfrac12p_{HT}=\tfrac12+\tfrac14p_H$, so $p_H=\tfrac23$. Starting from $\varnothing$, HHT wins with probability $2/3$.`
    ],
    answer: String.raw`$E[\text{HHT}]=8$, $E[\text{HTH}]=10$, and HHT beats HTH with probability $2/3$. Waiting times depend on how a pattern overlaps itself, not only on its per-position probability.`,
    check: "A simulation of 200,000 sequences per pattern gave mean waits of 8.0006 for HHT and 10.007 for HTH. HHT won 66.6% of 200,000 races, matching 2/3. Quick bound: every waiting time is at least 3, and 8 is exactly 1/(1/8), the long-run gap for a pattern that cannot overlap itself.",
    followups: [
      {
        question: "What are the expected waiting times for HH and for HT? Use them to explain the overlap effect in one sentence.",
        answer: [
          "HT: wait for the first H (2 flips on average), then for the first T after it (2 more), so the total is 4. Conway's rule agrees: only $k=2$ matches, giving $2^2=4$.",
          "HH: the prefix H equals the suffix H, so $E=2+4=6$. A failed second flip (HT) destroys all progress, while for HT a failed second flip (HH) keeps you one step from success.",
          "Self-overlapping patterns arrive in clumps, so the gaps between clumps are longer even though the long-run frequency is the same."
        ]
      },
      {
        question: "Penney's game: your opponent picks HHH first. Which three-flip pattern do you pick, and what is your winning probability?",
        answer: [
          "Pick THH. HHH can only win if the first three flips are HHH, which has probability 1/8.",
          "Otherwise a T appears before any HHH. From then on, the first time two H's in a row appear, they are preceded by a T and complete THH before HHH can form.",
          "So THH wins with probability 7/8. In general, the second player can always pick a pattern with odds of at least 2 to 1. The game is non-transitive, like rock-paper-scissors."
        ]
      }
    ],
    pitfalls: "Interviewers want a clean state definition and correct transitions after a failure. The classic bug is sending HH followed by H back to the start in the HHT chain, when the last two flips are still HH. Another is assuming that every failure resets progress. They also want the overlap explanation, not only the numbers. Strong candidates sanity-check with Conway's rule or a quick bound, and recognise that equal long-run frequency does not imply equal waiting time."
  },
  "iq:dice-reroll-optimal-stopping": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Optimal stopping · backward induction",
    where: "Typical of quant trading interviews (Jane Street, SIG, Optiver, Citadel)",
    question: String.raw`You roll a fair six-sided die and are paid an amount equal to the face value. After seeing a roll you may either keep it, or discard it and roll again. You may re-roll at most twice, so there are at most three rolls, and the last roll must be kept if you reach it. (a) What is the optimal strategy, and what is the expected payoff? (b) Suppose each re-roll costs a fee $c=\tfrac12$ that is deducted from your payoff. What changes, and what is the new value? (c) Instead of the decision above, suppose you always roll three times and are paid the best of the three faces. What is that expected payoff, and why does it exceed the answer to (a)?`,
    hints: [
      "Work backwards from the last roll. With one roll left the value is just the mean of a die. Then ask what a face must beat in order to be worth keeping.",
      String.raw`Let $V_k$ be the optimal expected payoff when $k$ rolls remain. After seeing a face $x$ with $k$ rolls left, keeping gives $x$ and re-rolling gives $V_{k-1}$, so $V_k=E[\max(X,V_{k-1})]$.`
    ],
    solution: [
      "Define $V_k$ as the optimal expected payoff with $k$ rolls remaining, counting the roll you are about to make. Dice have no memory and a re-roll discards the old face, so the future depends only on how many rolls remain. That justifies a recursion on $k$.",
      String.raw`Base case: with one roll left you must keep it, so $V_1=E[X]=\tfrac72$.`,
      String.raw`With two rolls left you see a face $x$. Keeping pays $x$, re-rolling is worth $V_1=3.5$ in expectation. So you keep if $x>3.5$, that is on 4, 5, 6, and the value is $$V_2=E[\max(X,3.5)]=\frac{3\cdot 3.5+4+5+6}{6}=\frac{17}{4}.$$`,
      String.raw`With three rolls left you keep a face only if it beats $V_2=4.25$, that is on 5 or 6. Hence $$V_3=E[\max(X,\tfrac{17}{4})]=\frac{4\cdot\frac{17}{4}+5+6}{6}=\frac{28}{6}=\frac{14}{3}\approx 4.667.$$ The strategy is: keep 5 or 6 on the first roll, keep 4, 5 or 6 on the second, and accept anything on the third.`,
      "Sanity checks: $V_1<V_2<V_3<6$, each re-roll option adds value but with diminishing returns (the increments are $0.75$ then $0.417$). The whole option package is worth $14/3-7/2=7/6$.",
      String.raw`(b) A fee changes the continuation value to $V_{k-1}-c$, so $V_k=E[\max(X,V_{k-1}-c)]$ with $V_1=3.5$. For $c=\tfrac12$: $V_2=E[\max(X,3)]=\frac{3+3+3+4+5+6}{6}=4$ and $V_3=E[\max(X,3.5)]=4.25$. You now re-roll a first roll of 1, 2 or 3, and on the second roll you re-roll only 1 or 2 (a 3 is a tie).`,
      String.raw`The fee is paid only when you actually re-roll, which is why the value falls from $14/3\approx4.667$ to $4.25$, less than $2c=1$ in total. The fee lowers your first-roll threshold from $4.25$ to $3.5$, because re-rolling is now less attractive.`,
      String.raw`(c) If you roll three times and take the maximum, $P(\max\le m)=(m/6)^3$, so $$E[\max]=\sum_{m=0}^{5}\Big(1-\big(\tfrac m6\big)^3\Big)=6-\frac{0+1+8+27+64+125}{216}=\frac{119}{24}\approx 4.958.$$`,
      String.raw`This is larger than $14/3$ because it has hindsight: you may keep the earlier face after seeing a later one. The strategy in (a) must commit at each step without recall, and the gap $\frac{119}{24}-\frac{14}{3}=\frac{7}{24}$ is exactly the value of recall.`
    ],
    answer: String.raw`(a) Keep 5 or 6 on the first roll, 4 or more on the second, anything on the third; value $14/3\approx4.667$. (b) With a fee of $\tfrac12$ per re-roll: thresholds drop to 3.5 and 3, and the value is $17/4=4.25$. (c) Best of three rolls: $119/24\approx4.958$, larger because recall is allowed.`,
    check: "Monte Carlo with 1,000,000 plays of the threshold strategy gave 4.6669 against 14/3 = 4.6667. The fee strategy gave 4.2504 against 4.25. Best of three gave 4.9577 against 4.9583. Each exact value was also computed with rational arithmetic from the recursion, and the ordering 3.5 < 4.25 < 4.667 < 4.958 < 6 is consistent.",
    followups: [
      {
        question: "How large can the fee be before you never re-roll, and what is V_4 if a fourth roll were allowed (no fee)?",
        answer: [
          String.raw`With one re-roll left you re-roll a face $x$ iff $x<3.5-c$. Even a roll of 1 is kept unless $c<2.5$. So for $c\ge 2.5$ you never re-roll at the last stage, and with more rolls left the bound is lower, since continuation values are larger.`,
          String.raw`With three re-rolls and no fee, $V_4=E[\max(X,14/3)]=\frac{4\cdot14/3+5+6}{6}=\frac{89}{18}\approx4.944$. The values $V_k$ climb toward 6 but each extra roll adds less: increments $0.75,0.42,0.28$.`,
          "The general lesson is that the value of an option is its upside above the continuation value, and the continuation value rises with the number of options left."
        ]
      },
      {
        question: "You can always roll n times and take the best face, paying a fee c per extra roll. When should you stop adding rolls?",
        answer: [
          String.raw`Let $m_n=E[\max]$ of $n$ dice, $m_n=6-\frac{1}{6^n}\sum_{j=1}^{5}j^n$. Then $m_1=3.5$, $m_2=161/36\approx4.472$, $m_3=119/24\approx4.958$, $m_4=5.245$. The marginal gains are $0.972$, $0.486$, $0.286$.`,
          "Add another roll as long as the marginal gain exceeds the fee, since the gain is decreasing in n the net payoff is concave and the first n where the next gain is below c is optimal. For a fee of 0.4 that means three rolls in total.",
          "Compare with the sequential game in part (b): there you pay the fee only when you actually re-roll and you decide after seeing each face, but you cannot recall an earlier face. The recall version always pays for every extra roll up front."
        ]
      }
    ],
    pitfalls: "The interviewer is looking for backward induction with a clean value function, not a guess like keep anything above 4. The standard errors are using the mean 3.5 as the threshold on every roll, forgetting that more remaining rolls make you pickier, and confusing 'keep the best of three' with the sequential game that cannot recall earlier faces. Strong candidates state the recursion V_k = E[max(X, V_{k-1})] immediately, compute 17/4 and 14/3 mentally, and explain the fee as a shift of the continuation value."
  },
  "iq:broken-stick-triangle": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Geometric probability · spacings",
    where: "Typical of quant trading and big tech interviews (Jane Street, Optiver, Google, Meta)",
    question: "A stick of length 1 is broken at two points chosen independently and uniformly at random. (a) What is the probability that the three pieces can form a triangle? (b) A different procedure: break the stick once at a uniform point, then break the longer of the two pieces at a uniform point. What is the probability that the three resulting pieces form a triangle? (c) Generalize (a): with $n-1$ independent uniform break points, what is the probability that the $n$ pieces can form an $n$-gon?",
    hints: [
      "Three lengths $a,b,c$ form a triangle exactly when each is less than the sum of the other two. If the total is 1, that is the same as saying each is less than $1/2$.",
      "The bad events \"piece $i$ is at least $1/2$\" cannot overlap. Compute the probability that one particular piece is at least $1/2$, using symmetry of the spacings, and add up."
    ],
    solution: [
      String.raw`With total length 1, the triangle inequality $a<b+c$ becomes $a<1-a$, so $a<\tfrac12$. The pieces form a triangle iff every piece is shorter than $\tfrac12$.`,
      String.raw`Let $B_i$ be the event that piece $i$ has length $\ge\tfrac12$. Two pieces cannot both be $\ge\tfrac12$ unless both equal $\tfrac12$ exactly, which has probability 0. So the $B_i$ are disjoint up to a null set and $P(\text{not a triangle})=\sum P(B_i)$.`,
      String.raw`The spacings made by $n-1$ i.i.d. uniform points are exchangeable, so $P(B_i)$ is the same for all pieces. For the first piece (the one starting at the left end) to exceed $s$, all $n-1$ break points must lie in $(s,1)$: $P(\text{piece}>s)=(1-s)^{n-1}$. With $n=3$ and $s=\tfrac12$ this is $\tfrac14$.`,
      String.raw`Therefore $P(\text{not a triangle})=3\cdot\tfrac14=\tfrac34$ and $P(\text{triangle})=\tfrac14$. This matches the geometric picture: $(x,y,z)$ with $x+y+z=1$ is uniform on a triangle, and the triangle condition cuts out the medial triangle, whose area is exactly one quarter.`,
      String.raw`(c) The same argument with $n$ pieces gives $P(B_i)=2^{-(n-1)}$ and $P(n\text{-gon})=1-n/2^{n-1}$. For $n=4$ this is $1/2$.`,
      String.raw`(b) Break once at $U\sim\text{Unif}(0,1)$. Let $L=\max(U,1-U)$, which is uniform on $[\tfrac12,1]$, and let the shorter piece have length $1-L<\tfrac12$. Now break $L$ at a uniform point, producing pieces $a$ and $L-a$ with $a\sim\text{Unif}(0,L)$.`,
      String.raw`The short piece is automatically less than $\tfrac12$. We need $a<\tfrac12$ and $L-a<\tfrac12$, that is $L-\tfrac12<a<\tfrac12$. This interval has length $1-L$, so conditional on $L$ the success probability is $\frac{1-L}{L}$.`,
      String.raw`Averaging over $L$, whose density is $2$ on $[\tfrac12,1]$: $$P=2\int_{1/2}^{1}\Big(\frac1L-1\Big)dL=2\Big(\ln 2-\tfrac12\Big)=2\ln2-1\approx0.3863.$$ The second procedure is better than the first, $0.386>0.25$, because always splitting the longer piece avoids leaving a giant piece.`
    ],
    answer: String.raw`(a) $\tfrac14$. (b) $2\ln2-1\approx0.3863$. (c) $1-n/2^{n-1}$, for example $1/2$ for four pieces.`,
    check: "Simulation with 1,000,000 trials gave 0.24985 for (a) and 0.38618 for (b), against 0.25 and 0.386294. For four pieces (three breaks), a simulation of 1,000,000 trials gave 0.5010 against the formula 0.5. Quick bound: the answer to (a) must be below 1/2, since a triangle needs both breaks to avoid making one piece long.",
    followups: [
      {
        question: "Which pieces are most likely to be the longest, and what is the expected length of the longest of the three pieces in (a)?",
        answer: [
          String.raw`By symmetry each piece is equally likely to be the longest. For spacings of $n-1$ uniform points, $E[\text{longest}]=\frac1n\sum_{k=1}^n\frac1k=\frac{H_n}{n}$.`,
          String.raw`For $n=3$, $E[\text{longest}]=\frac{1+1/2+1/3}{3}=\frac{11}{18}\approx0.611$, $E[\text{middle}]=\frac{1/2+1/3}{3}=\frac{5}{18}$ and $E[\text{shortest}]=\frac{1/3}{3}=\frac19$. These add to $\frac{11+5+2}{18}=1$ as they must.`,
          "The qualitative point is that random breaks are very uneven: the longest piece is on average more than 60 percent of the stick."
        ]
      },
      {
        question: "Why is the probability that a random triangle contains the center of a circle also 1/4, and what is the link to this problem?",
        answer: [
          "Place three points on a circle. The triangle contains the center exactly when each of the three arcs between consecutive points is shorter than half the circle.",
          "The arcs are the spacings of two uniform points on a circle of circumference 1 (after cutting at the first point), the same joint law as the three pieces of the stick, so the probability is again 1/4.",
          "This is an equivalent way of stating that the triangle is acute: an inscribed triangle is acute iff it contains the center."
        ]
      }
    ],
    pitfalls: "The interviewer is looking for the reduction to 'every piece below 1/2' and the disjointness argument, which gives the answer without integration. Common mistakes are to condition on the position of the first break and integrate a messy piecewise area, to forget that two long pieces cannot occur together (and so add rather than use inclusion-exclusion), and to assume the choice of procedure does not matter. For part (b) the trap is to break a uniformly chosen piece rather than the longer one."
  },
  "iq:uniform-sum-exceeds-one": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Order of random sums · integral equations · e",
    where: "Typical of quant trading and AI research interviews (Jane Street, Citadel, HRT, DeepMind)",
    question: String.raw`Draw independent $\text{Uniform}(0,1)$ numbers $U_1,U_2,\dots$ one at a time and stop as soon as the running sum $S_n=U_1+\dots+U_n$ exceeds 1. Let $N$ be the number of draws. (a) Show that $E[N]=e$. (b) More generally, let $N_t$ be the first $n$ with $S_n>t$, for $t\in[0,1]$. Find $m(t)=E[N_t]$. (c) Find $\text{Var}(N)$ and $E[S_N]$.`,
    hints: [
      String.raw`Use the tail-sum formula $E[N]=\sum_{n\ge0}P(N>n)$. The event $N>n$ means the first $n$ draws sum to at most 1. What is the volume of $\{x_1+\dots+x_n\le1\}$ inside the unit cube?`,
      String.raw`For part (b) condition on the first draw $x$. If $x>t$ you stop after one draw. Otherwise you are in the same problem with the smaller threshold $t-x$. This gives an integral equation $m(t)=1+\int_0^t m(u)\,du$.`
    ],
    solution: [
      String.raw`Tail sum: for a nonnegative integer variable $N$, $E[N]=\sum_{n\ge0}P(N>n)$. The event $\{N>n\}$ is $\{S_n\le1\}$ because the sum is increasing.`,
      String.raw`$P(S_n\le t)$ is the volume of the simplex $\{x\in[0,1]^n:\ x_1+\dots+x_n\le t\}$. For $t\le1$ the cube constraint is inactive. Substitute partial sums $y_k=x_1+\dots+x_k$: this linear map has determinant 1 and sends the simplex onto the ordered region $\{0\le y_1\le\dots\le y_n\le t\}$. That region is one of the $n!$ equally sized orderings of the cube $[0,t]^n$, so its volume is $t^n/n!$.`,
      String.raw`With $t=1$, $P(N>n)=1/n!$ for all $n\ge0$. Then $E[N]=\sum_{n\ge0}\frac{1}{n!}=e$. As a plausibility check, $N\ge2$ always, and $P(N>2)=\tfrac12$, so $E[N]\ge2+\tfrac12=2.5$ already, and the rest of the series adds $\tfrac16+\tfrac1{24}+\dots\approx0.218$.`,
      String.raw`(b) For $t\in[0,1]$, $P(N_t>n)=t^n/n!$, so $m(t)=\sum_{n\ge0}t^n/n!=e^t$.`,
      String.raw`Cross-check by first-step analysis. Condition on $U_1=x$: if $x>t$ we stop after 1 draw; if $x\le t$ we have used 1 draw and face a fresh problem with threshold $t-x$. So $$m(t)=1+\int_0^t m(t-x)\,dx=1+\int_0^t m(u)\,du.$$ Differentiating gives $m'(t)=m(t)$ with $m(0)=1$, hence $m(t)=e^t$. The equation is only valid for $t\le1$, because for larger $t$ the draw $x$ can range up to 1 only, not up to $t$.`,
      String.raw`The distribution is very concentrated: $P(N=n)=\frac{n-1}{n!}$ gives $P(N=2)=\tfrac12$, $P(N=3)=\tfrac13$, $P(N=4)=\tfrac18$, so about 96 percent of runs stop within four draws. The mean $e\approx2.718$ is therefore a weighted average dominated by 2, 3 and 4 draws, which is a useful sanity check on the order of magnitude.`,
      String.raw`(c) For the second moment use $E[N^2]=\sum_{n\ge0}(2n+1)P(N>n)=\sum_{n\ge0}\frac{2n+1}{n!}=2e+e=3e$ (since $\sum n/n!=e$). Then $\text{Var}(N)=3e-e^2\approx0.7658$.`,
      String.raw`For $E[S_N]$ use Wald's identity, valid because $N$ is a stopping time with finite mean: $E[S_N]=E[N]\,E[U]=\frac e2\approx1.359$. The overshoot is positive, which is why the answer exceeds 1.`
    ],
    answer: String.raw`$E[N]=e$, $E[N_t]=e^t$ for $t\in[0,1]$, $\text{Var}(N)=3e-e^2\approx0.766$, and $E[S_N]=e/2\approx1.359$.`,
    check: "A simulation of 1,000,000 runs gave E[N] = 2.71807 against e = 2.71828 and Var(N) = 0.7658 against 0.7658. For t = 0.3 and t = 0.7 the simulated means were 1.3508 and 2.0135 against e^0.3 = 1.3499 and e^0.7 = 2.0138. Wald's identity gave E[S_N] = 1.35899 against e/2 = 1.35914.",
    followups: [
      {
        question: "Draw uniforms until the first descent, meaning the first n with U_n < U_{n-1}. What is the expected number of draws? Compare with part (a).",
        answer: [
          String.raw`Let $D$ be the number of draws. $D>n$ means $U_1<U_2<\dots<U_n$, an increasing sequence, which has probability $1/n!$ because every ordering of $n$ i.i.d. continuous draws is equally likely. This holds for $n\ge1$, and $P(D>0)=1$.`,
          String.raw`So $E[D]=\sum_{n\ge0}\frac1{n!}=e$. In fact $D$ has the same distribution as $N$ in part (a). The equality $P(S_n\le1)=P(U_1<\dots<U_n)=1/n!$ is the reason the two stopping times share one distribution.`,
          "A simulation of 1,000,000 runs of the descent game gave a mean of 2.71835 and a variance of 0.7669, matching e and 3e - e^2."
        ]
      },
      {
        question: "What is the distribution of N, and why does P(N = n) = (n-1)/n! for n >= 2?",
        answer: [
          String.raw`$P(N=n)=P(N>n-1)-P(N>n)=\frac1{(n-1)!}-\frac1{n!}=\frac{n-1}{n!}$ for $n\ge2$, and $P(N=1)=0$, because one draw is never above 1.`,
          String.raw`So $P(N=2)=\tfrac12$, $P(N=3)=\tfrac13$, $P(N=4)=\tfrac18$, $P(N=5)=\tfrac1{30}$. These probabilities decay super-exponentially, so $N$ is almost always 2, 3 or 4, with mean $e\approx2.718$.`,
          String.raw`As a check, $\sum_{n\ge2}\frac{n-1}{n!}=\sum\frac{1}{(n-1)!}-\sum\frac1{n!}=(e-1)-(e-2)=1$. The mean also follows directly: $E[N]=\sum_{n\ge2}\frac{n(n-1)}{n!}=\sum_{n\ge2}\frac{1}{(n-2)!}=e$, which confirms the tail-sum computation by an independent route.`
        ]
      }
    ],
    pitfalls: "Interviewers want the tail-sum identity combined with the simplex volume 1/n!, which makes the answer fall out in two lines. Many candidates try to compute the density of the stopping index directly with convolutions, or guess 2 because the expected value of one draw is 1/2. The generalization e^t is the test of understanding: it must be derived through the integral equation or the tail sum, and a good candidate notes that it only holds for t at most 1. Strong answers also mention the link to descents and permutations."
  },
  "iq:red-black-card-game": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Optimal stopping · dynamic programming",
    where: "Typical of quant trading interviews (Jane Street, Citadel, SIG, HRT)",
    question: "A shuffled deck has 26 red and 26 black cards. You draw cards one at a time from the top. Each red card pays you +1 and each black card costs you 1 (the running profit is reds minus blacks seen so far). You may stop at any time, including before drawing anything and after the last card, and keep the running profit at that point. (a) Set up the dynamic program and solve it exactly for 2 red and 2 black cards by hand. (b) What is the expected value of the optimal strategy for the full deck? (c) Find the exact expected profit of the simple strategy 'stop the first time you are strictly ahead', and explain why the optimal value is much larger.",
    hints: [
      "Let $V(r,b)$ be the expected additional profit under optimal play with $r$ red and $b$ black cards left. The running profit is a sunk amount and does not affect future decisions. What are $V(r,0)$ and $V(0,b)$?",
      String.raw`Compare stopping (additional profit 0) with continuing: $V(r,b)=\max\Big\{0,\ \frac{r}{r+b}\big(1+V(r-1,b)\big)+\frac{b}{r+b}\big(-1+V(r,b-1)\big)\Big\}$. For (c), use a ballot-type count for paths that never go above 0.`
    ],
    solution: [
      "The deck is a uniformly random arrangement, so given the counts $(r,b)$ left, the next card is red with probability $r/(r+b)$. Profit is additive, so only the future matters and $(r,b)$ is a sufficient state. Stopping is worth 0 additional profit.",
      "Boundary values: $V(0,b)=0$ (only blacks remain, stop) and $V(r,0)=r$ (only reds remain, take all of them).",
      String.raw`Recursion: $$V(r,b)=\max\Big\{0,\ \tfrac{r}{r+b}\big(1+V(r-1,b)\big)+\tfrac{b}{r+b}\big(-1+V(r,b-1)\big)\Big\}.$$`,
      String.raw`Small cases: $V(1,1)=\tfrac12(1+0)+\tfrac12(-1+1)=\tfrac12$. $V(2,1)=\tfrac23(1+\tfrac12)+\tfrac13(-1+2)=\tfrac43$. $V(1,2)=\tfrac13(1+0)+\tfrac23(-1+\tfrac12)=0$, so stopping and continuing tie there.`,
      String.raw`Now $V(2,2)=\tfrac12\big(1+V(1,2)\big)+\tfrac12\big(-1+V(2,1)\big)=\tfrac12\cdot1+\tfrac12\cdot\tfrac13=\tfrac23$. Optimal play for 2R/2B: draw a card; if it is red you are at $(1,2)$ with +1 in hand, stop; if it is black you are at $(2,1)$ with -1 in hand, continue. Check: $\tfrac12\cdot1+\tfrac12\cdot\big(-1+\tfrac43\big)=\tfrac12+\tfrac16=\tfrac23$.`,
      String.raw`(b) The table has $27\times27$ entries and the recursion is exact in rational arithmetic. Evaluating it gives $V(26,26)\approx2.6245$. The optimal rule is a boundary: at the start you stop when you are 6 ahead, later the required lead is smaller (5 after 5 blacks, 4 after 10 blacks, 3 after 20 blacks, 1 near the end). The expected profit grows like $\sqrt n$: $V(n,n)/\sqrt n=0.508,\ 0.515,\ 0.519,\ 0.520$ for $n=10,26,100,200$.`,
      String.raw`(c) Let $n=26$. 'Stop when first strictly ahead' pays $1$ if the profit path ever reaches $+1$ and 0 otherwise (the deck always ends at 0). The paths that never go above 0 are counted by the Catalan number $C_n=\frac1{n+1}\binom{2n}{n}$ out of $\binom{2n}{n}$, so the probability of never being ahead is $\frac1{n+1}$.`,
      String.raw`Hence the expected profit is $1-\frac1{27}=\frac{26}{27}\approx0.963$. The optimal value 2.62 is far larger because the game is mean reverting: after a bad start the remaining deck is rich in reds, so continuing has positive expected gain, and you only cash out when the lead is large enough that the remaining deck is rich in blacks. Stopping at $+1$ throws that away. An upper bound is the hindsight value $E[\max_k S_k]\approx4.04$, so $0.963<2.62<4.04$.`
    ],
    answer: String.raw`(a) $V(2,2)=\tfrac23$, with $V(1,1)=\tfrac12$, $V(2,1)=\tfrac43$ and $V(1,2)=0$. (b) $V(26,26)\approx2.6245$. (c) The 'stop when ahead' strategy earns exactly $\tfrac{26}{27}\approx0.963$.`,
    check: "Exact rational dynamic programming gave V(2,2) = 2/3 and V(26,26) = 2.62448 (2.6245). A simulation of the optimal boundary rule on 100,000 shuffled decks gave an average profit of 2.628. The stop-when-ahead rule gave 0.9628 against 26/27 = 0.9630. The hindsight maximum of the profit path averaged 4.04, an upper bound.",
    followups: [
      {
        question: "Give an exact upper bound by letting a prophet stop at the maximum of the profit path, and compare its size with the optimal value as the deck grows.",
        answer: [
          String.raw`With $n$ red and $n$ black cards the profit path is a bridge of $2n$ steps. By the reflection principle $P(\max\ge k)=\binom{2n}{n+k}/\binom{2n}{n}$ for $k\ge1$. Summing over $k$ gives $E[\max]=\frac{4^n}{2\binom{2n}{n}}-\frac12\approx\frac{\sqrt{\pi n}}{2}-\frac12$.`,
          String.raw`For $n=26$ this equals $4.04$, matching the simulation. The optimal online value $V(n,n)$ was computed as $0.508\sqrt n$, $0.515\sqrt n$, $0.519\sqrt n$, $0.520\sqrt n$ for $n=10,26,100,200$, while the prophet is about $0.886\sqrt n$ for large $n$.`,
          "So the online player captures roughly 59 percent of the hindsight value for large decks. The gap is the price of not knowing the future."
        ]
      },
      {
        question: "Each card has a mean of zero when you start. Why can optimal stopping still earn 2.62 when stopping rules cannot beat zero for fair coin flips?",
        answer: [
          String.raw`Given the history, the next card is red with probability $r/(r+b)$, so its conditional mean is $\frac{r-b}{r+b}=-\frac{P}{r+b}$, where $P$ is the profit so far. The drift is positive when you are behind and negative when you are ahead.`,
          "So the profit path is mean reverting, unlike the sum of independent fair coin flips. For independent flips over a fixed number of rounds the profit is a martingale, optional stopping gives expected profit 0 for every stopping rule, and no strategy helps.",
          "Here the dependence between cards is what creates value: continue while behind, since the deck is then rich in reds, and cash out when ahead. Drawing without replacement is exactly what makes the game exploitable."
        ]
      }
    ],
    pitfalls: "The interviewer wants a clean state (red and black remaining), the max with the stopping value of 0, and correct small-case arithmetic, including noticing that the tie at (1,2) does not matter. Common mistakes: believing that the answer is 0 because the game is fair, stopping at the first lead (which only earns 26/27), and including the sunk profit in the state. The 'Catalan over binomial' count and the idea that optimal stopping beats the martingale intuition show maturity."
  },
  "iq:two-sixes-in-a-row": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Markov chains · first-step analysis",
    where: "Typical of quant trading interviews (Jane Street, Optiver, SIG, IMC)",
    question: "A fair six-sided die is rolled repeatedly. (a) What is the expected number of rolls until two consecutive sixes appear for the first time? (b) What is the expected number of rolls until $n$ consecutive sixes appear? (c) Without computing, why must the answer to (a) exceed $36$, the reciprocal of the probability $1/36$ that any given pair of rolls is a double six?",
    hints: [
      String.raw`Track only the current run length of sixes, $j\in\{0,1,\dots,n-1\}$. A non-six sends you back to $0$. Write $E_j$ for the expected remaining rolls from run length $j$.`,
      "There is a faster recursion: to get $n$ in a row you first need $n-1$ in a row. From that moment, one more roll either finishes (prob $1/6$) or throws you back to the very start (prob $5/6$)."
    ],
    solution: [
      "States: $j$ = current number of consecutive sixes at the end of the sequence, with $j=0,1$ for the target of two sixes, and the absorbing state $2$. Let $E_j$ be the expected number of additional rolls from state $j$, with $E_2=0$.",
      String.raw`From state 0: any roll costs one roll, a six moves to state 1 and anything else stays at 0, so $E_0=1+\tfrac16E_1+\tfrac56E_0$. From state 1: a six finishes, anything else resets to 0, so $E_1=1+\tfrac56E_0$.`,
      String.raw`From the first equation, $\tfrac16E_0=1+\tfrac16E_1$, so $E_0=6+E_1$. Substituting the second equation gives $E_0=6+1+\tfrac56E_0$, hence $\tfrac16E_0=7$ and $E_0=42$.`,
      String.raw`(b) Let $T_n$ be the expected waiting time for $n$ sixes in a row. To finish you must first reach $n-1$ in a row, which takes $T_{n-1}$ rolls on average. Then roll once more: with probability $\tfrac16$ you are done, and with probability $\tfrac56$ the run is broken and the process restarts from nothing.`,
      String.raw`This gives $T_n=T_{n-1}+1+\tfrac56T_n$, that is $\tfrac16T_n=T_{n-1}+1$, so $$T_n=6T_{n-1}+6,\qquad T_0=0.$$ Then $T_1=6$ (geometric), $T_2=42$, $T_3=258$, consistent with part (a).`,
      String.raw`Solve the recursion: the constant solution is $T=-\tfrac65$, so $T_n+\tfrac65=6\big(T_{n-1}+\tfrac65\big)$ and $T_n+\tfrac65=\tfrac65\cdot6^n$. Therefore $$T_n=\frac{6^{n+1}-6}{5}=6+6^2+\dots+6^n.$$ For $n=5$ that is $9330$ rolls.`,
      "(c) The formula agrees with Conway's overlap rule: add $6^k$ for every $k$ such that the first $k$ symbols of the pattern equal its last $k$ symbols. The pattern 66 overlaps itself at $k=1$ and $k=2$ (the whole pattern), giving $6+36=42$.",
      "Intuition for (c): the long-run frequency of a double six is $1/36$ per position, but occurrences come in clumps. A run of sixes of length $m$ contains $m-1$ double sixes, so the gaps between clumps are longer than $36$. A pattern that cannot overlap itself, such as the pair 6 then 5, has expected waiting time exactly $36$."
    ],
    answer: String.raw`(a) $42$ rolls. (b) $T_n=\dfrac{6^{n+1}-6}{5}$, so $6,\ 42,\ 258,\ 1554,\ 9330,\dots$ (c) $42>36$ because 66 overlaps itself, so double sixes arrive in clumps.`,
    check: "Simulation: 30,000 runs for one six gave a mean of 6.04, 30,000 runs for two sixes gave 42.04, and 3,000 runs for three sixes gave 261.2 (standard error about 4.7) against the exact 258. The recursion T_n = 6 T_{n-1} + 6 reproduces 6, 42, 258 and matches the general formula (1 - p^n)/((1 - p) p^n) with p = 1/6.",
    followups: [
      {
        question: "What is the expected number of rolls until a 6 is immediately followed by a 5, and why does it differ from 42?",
        answer: [
          String.raw`States: $\varnothing$, and 'last roll was 6'. From $\varnothing$ you need a 6: $E_\varnothing=1+\tfrac16E_6+\tfrac56E_\varnothing$. From state 6: a 5 finishes, a 6 stays in state 6 (the last roll is still a 6), anything else resets: $E_6=1+\tfrac16\cdot0+\tfrac16E_6+\tfrac46E_\varnothing$.`,
          String.raw`From the second equation, $\tfrac56E_6=1+\tfrac46E_\varnothing$. From the first, $\tfrac16E_\varnothing=1+\tfrac16E_6$, so $E_\varnothing=6+E_6$. Substitute: $\tfrac56E_6=1+\tfrac46(6+E_6)=5+\tfrac46E_6$, so $\tfrac16E_6=5$, $E_6=30$ and $E_\varnothing=36$.`,
          "The answer is exactly 36 because the pattern 65 cannot overlap itself: its last symbol 5 is not its first symbol 6. In Conway's rule only the full-length match counts, giving 6^2 = 36, while 66 has the extra match at length 1, which adds 6."
        ]
      },
      {
        question: "For a biased die or coin with success probability p per roll, what is the expected wait for n consecutive successes? Check against the fair coin.",
        answer: [
          String.raw`Redo the argument with $p$: $T_n=T_{n-1}+1+(1-p)T_n$, so $T_n=\frac{T_{n-1}+1}{p}$. Solving gives $$T_n=\frac{1-p^n}{(1-p)\,p^n}.$$`,
          String.raw`For the fair coin with $p=\tfrac12$: $T_n=\frac{1-2^{-n}}{\tfrac12\cdot2^{-n}}=2^{n+1}-2$. For $n=2$ this is $6$ (the known wait for HH) and for $n=3$ it is $14$. For $p=\tfrac16$ and $n=2$ it gives $\frac{35/36}{(5/6)(1/36)}=42$.`,
          "The wait grows geometrically in n, like p to the power minus n. This is why 10 heads in a row in a long sequence of coin flips is not at all surprising: you expect it after about 2000 flips."
        ]
      }
    ],
    pitfalls: "The interviewer wants the minimal state (current run of sixes) and the reset-to-zero transition on a failed roll. The classic wrong answers are 36 (reciprocal of the pair probability) and 12 (two geometric waits of mean 6). The generalization T_n = 6 T_{n-1} + 6 is the more elegant way to see the structure, and a strong candidate explains why overlap with itself makes the wait longer than 1/p^n."
  },
  "iq:coupon-collector-die": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Coupon collector · sums of geometrics · indicator variables",
    where: "Typical of quant trading and big tech interviews (Optiver, IMC, Jane Street, Google, Meta)",
    question: "A fair six-sided die is rolled repeatedly. (a) What is the expected number of rolls until every face has appeared at least once? (b) What is the variance of that number? (c) After a fixed number $n$ of rolls, what is the expected number of distinct faces seen, and its variance? Evaluate at $n=6,10,14$.",
    hints: [
      "Split the waiting time into stages: the stage in which you already hold k distinct faces and wait for a new one. Each stage is a geometric random variable.",
      String.raw`For part (c) use indicators: let $I_j=1$ if face $j$ has appeared. Then $E[\text{distinct}]=\sum_jP(I_j=1)$, and for the variance use $P(\text{both faces } j,k \text{ unseen})=(4/6)^n$.`
    ],
    solution: [
      String.raw`Let $T_i$ be the number of rolls needed to go from $i-1$ distinct faces to $i$. When you hold $i-1$ faces, a roll is new with probability $p_i=\frac{6-(i-1)}{6}=\frac{7-i}{6}$. So $T_i$ is geometric with mean $1/p_i$, and the total $T=T_1+\dots+T_6$ is a sum of independent geometrics.`,
      String.raw`Expectation: $E[T]=\sum_{i=1}^{6}\frac{6}{7-i}=6\Big(1+\tfrac12+\tfrac13+\tfrac14+\tfrac15+\tfrac16\Big)=6H_6=6\cdot\tfrac{49}{20}=14.7.$`,
      String.raw`Variance: the stage waits are independent, and a geometric variable with success probability $p$ has variance $(1-p)/p^2$. With $k=7-i$ and $p=k/6$: $$\text{Var}(T)=\sum_{k=1}^{6}\frac{1-k/6}{(k/6)^2}=36\sum_{k=1}^{6}\frac1{k^2}-6H_6.$$`,
      String.raw`Numerically $\sum_{k=1}^6k^{-2}=1.49139$, so $\text{Var}(T)=53.69-14.7=38.99$ exactly $\tfrac{3899}{100}$, and $\text{sd}(T)=6.24$. The wait is right-skewed: its median is 13 rolls, the mean is 14.7, and the 90th and 99th percentiles are 23 and 36 rolls.`,
      String.raw`Why the stages behave this way: once you hold $i-1$ distinct faces, every roll is an independent trial with the same chance $p_i$ of being new, so the time to the next new face is geometric. Different stages use different rolls, so the stage times are independent and their variances add. The last stage has $p_6=\tfrac16$ and contributes a mean of 6 and a variance of 30 on its own, which is most of the spread.`,
      String.raw`(c) Let $D_n$ be the number of distinct faces after $n$ rolls and $I_j$ indicate that face $j$ appeared. $P(I_j=0)=(5/6)^n$, so $$E[D_n]=6\Big(1-\big(\tfrac56\big)^n\Big).$$`,
      String.raw`For the variance let $a=(5/6)^n$ and $b=(4/6)^n=P(\text{faces }j\text{ and }k\text{ both missing})$. The indicators are negatively correlated: $\text{Cov}(I_j,I_k)=b-a^2$ (the covariance of the unseen indicators equals that of the seen indicators). Hence $$\text{Var}(D_n)=6a(1-a)+30(b-a^2)=6a+30b-36a^2.$$`,
      String.raw`Values: $n=6$: $E=3.991$, $\text{Var}=0.605$; $n=10$: $E=5.031$, $\text{Var}=0.550$; $n=14$: $E=5.533$, $\text{Var}=0.352$. After six rolls (the number of faces) you have seen only about four distinct faces on average, which is why the waiting time is much longer than 6.`,
      String.raw`Consistency: $P(T>n)=P(D_n<6)$ and the identity $E[T]=\sum_{n\ge0}P(D_n<6)=14.7$ links parts (a) and (c).`
    ],
    answer: String.raw`(a) $E[T]=6H_6=14.7$. (b) $\text{Var}(T)=36\sum_{k=1}^6k^{-2}-6H_6=38.99$, standard deviation $6.24$. (c) $E[D_n]=6\big(1-(5/6)^n\big)$ and $\text{Var}(D_n)=6a+30b-36a^2$ with $a=(5/6)^n$, $b=(2/3)^n$; for $n=6,10,14$ the means are $3.99,\ 5.03,\ 5.53$.`,
    check: "200,000 simulated collections gave a mean of 14.693 and a variance of 38.89 against 14.7 and 38.99. For 100,000 sequences of n rolls the average number of distinct faces was 3.992, 5.031 and 5.532 for n = 6, 10, 14, matching 3.991, 5.031, 5.533, and the sample variances 0.602, 0.547, 0.352 matched 0.605, 0.550, 0.352. The percentiles were obtained by inclusion-exclusion.",
    followups: [
      {
        question: "What is the expected number of rolls until both a 1 and a 2 have appeared? Do it two ways.",
        answer: [
          String.raw`Stage argument: first wait for either a 1 or a 2, which has probability $\tfrac13$ per roll, mean 3. Then wait for the other specific face, probability $\tfrac16$, mean 6. Total $3+6=9$.`,
          String.raw`Inclusion-exclusion on maxima: $E[\max(T_1,T_2)]=E[T_1]+E[T_2]-E[\min(T_1,T_2)]=6+6-3=9$.`,
          "A simulation of 200,000 runs gave 8.98. The same two methods generalize: the first uses the stage waiting times, and the second the identity max = sum - min."
        ]
      },
      {
        question: "For N equally likely coupons, how does the expected collection time grow, and how many draws give 99 percent confidence of having them all?",
        answer: [
          String.raw`$E[T]=NH_N\approx N\ln N+\gamma N+\tfrac12$, with $\gamma\approx0.5772$ Euler's constant. For $N=6$ the approximation gives $6\cdot1.7918+3.463+0.5=14.7$.`,
          String.raw`Union bound: $P(\text{face }j\text{ missing after }n)=(1-1/N)^n\le e^{-n/N}$, so $P(T>n)\le Ne^{-n/N}$. Setting this to $\delta$ gives $n\ge N\ln(N/\delta)$. For $N=6$ and $\delta=0.01$ this gives $n\ge6\ln600=38.4$, a bit above the exact 99th percentile 36.`,
          "The takeaway: the mean is N ln N, and the tail is exponential on the scale N, so being 99 percent sure costs only about 4.6 N extra rolls."
        ]
      }
    ],
    pitfalls: "The interviewer wants the decomposition into independent geometric stages, the correct stage probabilities (6/6, 5/6, ..., 1/6), and the harmonic number. Common errors are using 1/6 for every stage, forgetting that the stages are independent so variances add, and treating the indicators for distinct faces as independent in part (c). A good answer also explains why the first few faces come quickly and the last one dominates the wait: the last stage alone has mean 6."
  },
  "iq:hundred-prisoners-boxes": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Random permutations · cycle structure · correlation",
    where: "Typical of quant trading, big tech and AI research interviews (Jane Street, Google, DeepMind)",
    question: String.raw`A warden places the numbers $1,\dots,100$ in 100 closed boxes, one number per box, in uniformly random order. Each of 100 prisoners, numbered $1,\dots,100$, enters the room alone, may open at most 50 boxes, and then leaves everything exactly as it was; prisoners cannot communicate afterward. All prisoners are freed only if every prisoner finds his own number. Before the game they may agree on a strategy. (a) If each prisoner opens 50 boxes at random, what is the success probability? (b) Describe a strategy that does much better and compute its success probability exactly. (c) Explain why this is possible even though each prisoner individually still succeeds with probability only $\tfrac12$.`,
    hints: [
      "Think of the arrangement of numbers in boxes as a permutation. Is there a way to choose the next box to open that depends on what the previous box contained, and that links the prisoners' successes together?",
      "Prisoner $i$ opens box $i$, then the box whose number equals the number he just found, and so on. When does this walk find the number $i$, and what structure of the permutation controls that?"
    ],
    solution: [
      String.raw`(a) With random choices each prisoner independently succeeds with probability $50/100=\tfrac12$, and the 100 events are independent, so the joint probability is $2^{-100}\approx7.9\times10^{-31}$. Effectively hopeless.`,
      String.raw`(b) Strategy: prisoner $i$ first opens box $i$, finds a number $x_1$, then opens box $x_1$, finds $x_2$, and so on, for at most 50 boxes. Let $\sigma(j)$ be the number in box $j$. The prisoner follows the sequence $i,\sigma(i),\sigma^2(i),\dots$.`,
      String.raw`This walk follows the cycle of the permutation $\sigma$ that contains $i$. The number $i$ is found exactly when the walk returns to $i$: if $L$ is the length of $i$'s cycle, he finds his number in the $L$-th box he opens. So prisoner $i$ succeeds iff his cycle has length $\le50$.`,
      String.raw`Hence all prisoners succeed iff the permutation has no cycle of length greater than 50. The strategy is a deterministic function of $\sigma$, so the success event is a property of the random permutation alone.`,
      String.raw`Count permutations of $n=100$ that contain a cycle of length $k>50$. Choose its elements in $\binom{100}{k}$ ways, arrange them in a cycle in $(k-1)!$ ways, and permute the remaining $100-k$ elements arbitrarily in $(100-k)!$ ways: the count is $\frac{100!}{k}$. So a fraction $\frac1k$ of all permutations have a cycle of length exactly $k$ (for $k>50$).`,
      String.raw`At most one cycle can have length $>50$ (two would need more than 100 elements), so these events for $k=51,\dots,100$ are disjoint, and $$P(\text{fail})=\sum_{k=51}^{100}\frac1k=H_{100}-H_{50}\approx0.6882.$$ Therefore $$P(\text{success})=1-\sum_{k=51}^{100}\frac1k\approx0.3118,$$ which is about $4\times10^{29}$ times larger than $2^{-100}$.`,
      String.raw`(c) For a fixed prisoner $i$ the cycle length is uniform on $\{1,\dots,100\}$: $P(L=k)=\frac{(n-1)!}{(n-k)!}\cdot\frac{(n-k)!}{n!}=\frac1n$. So $P(L\le50)=\tfrac12$ exactly as before: each prisoner alone has a coin flip, and the strategy does not improve any marginal.`,
      "The improvement comes from correlation. Under random guessing failures are independent, so the failure probability of the group accumulates. Under the cycle strategy failures are perfectly nested: one long cycle causes more than 50 prisoners to fail simultaneously, and otherwise all succeed. Concentrating the failures into a single event of probability $0.69$ instead of spreading them over $100$ independent events is the whole trick. This strategy is known to be optimal."
    ],
    answer: String.raw`(a) $2^{-100}\approx7.9\times10^{-31}$. (b) Follow the cycle starting from your own box; all succeed iff no cycle exceeds length 50, with probability $1-(H_{100}-H_{50})\approx0.3118$. (c) Each prisoner still succeeds with probability $\tfrac12$, but the failures are perfectly correlated through the cycle structure.`,
    check: "The exact cycle-count recursion gave a fraction of permutations with no cycle longer than 50 of 0.311828, equal to 1 - sum_{k=51}^{100} 1/k = 0.3118278. A simulation of 200,000 random permutations gave 0.31286. Brute-force enumeration for small n gave 5/12 for n = 4 and 23/60 for n = 6, matching 1 - (1/3 + 1/4) and 1 - (1/4 + 1/5 + 1/6).",
    followups: [
      {
        question: "What is the limiting success probability as the number of prisoners 2n grows, and does it decrease with n?",
        answer: [
          String.raw`For $2n$ prisoners who each open $n$ boxes the success probability is $1-\sum_{k=n+1}^{2n}\frac1k$. As $n\to\infty$, this sum is a Riemann sum of $\int_{1/2}^{1}\frac{dx}{x}=\ln2$, so the success probability tends to $1-\ln2\approx0.3069$.`,
          "The probability decreases with n: for 10, 20, 50 and 100 prisoners it equals 0.354, 0.331, 0.317 and 0.312, and for 1,000 prisoners it is 0.3074. The strategy therefore gives about 31 percent for any number of prisoners, which is striking.",
          "The limit does not depend on n, which is the sense in which the strategy scales: the question is whether the longest cycle of a random permutation exceeds half the length."
        ]
      },
      {
        question: "Under the cycle strategy, what is the expected number of prisoners who succeed, and why does the number of freed prisoners not help here?",
        answer: [
          String.raw`Each prisoner succeeds with probability $\tfrac12$, so by linearity the expected number of successful prisoners is $50$, even though the number of successes is either $100$ (probability $0.3118$) or at most 49 (a long cycle of length $k>50$ makes all of its $k$ members fail, so at most $100-k$ succeed).`,
          "The distribution is therefore bimodal. Since the group is freed only if all succeed, the average number of successes is not the relevant objective: what matters is the probability of the extreme event of 100 successes.",
          "The lesson for probability puzzles is that positive correlation can raise the probability of an all-or-nothing event while leaving every marginal unchanged."
        ]
      }
    ],
    pitfalls: "The interviewer wants the permutation viewpoint, the exact count 100!/k of permutations with a cycle of length k, and the disjointness argument for k above 50. Common mistakes are to think the strategy improves each prisoner's odds (it does not: it is exactly one half for everyone), to sum the cycle probabilities for k up to 50 instead of above it, and to fail to explain that the gain comes from correlated failures. The harmonic sum H_100 - H_50 and the limit 1 - ln 2 are expected."
  },
  "iq:points-on-circle-semicircle": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Geometric probability · symmetry and disjoint events",
    where: "Typical of quant trading and big tech interviews (Jane Street, Optiver, Google, Meta)",
    question: "Choose $n$ points independently and uniformly at random on a circle. (a) What is the probability that all $n$ points lie in some semicircle (a closed half of the circle)? (b) Deduce the probability that a triangle formed by three random points on a circle contains the center. (c) Generalize to the sphere: what is the probability that four random points on a sphere form a tetrahedron that contains the center?",
    hints: [
      "For each point, ask: what is the probability that all the other points lie in the half circle going clockwise from this point? Then ask whether these n events can overlap.",
      String.raw`The center lies inside the convex hull of the points iff the points are not contained in any semicircle. For the sphere think of Wendel's theorem for $n$ points in $\mathbb R^d$ and count sign patterns.`
    ],
    solution: [
      String.raw`Label the points $P_1,\dots,P_n$. Let $A_i$ be the event that all other points lie in the half circle that starts at $P_i$ and runs clockwise. Given $P_i$, each other point independently falls in that half circle with probability $\tfrac12$, so $P(A_i)=2^{-(n-1)}$.`,
      "If all points lie in some semicircle, then there is exactly one point, the 'first' point going clockwise, that starts such a semicircle: it is the point immediately after the largest empty gap, which exceeds half the circle. So exactly one $A_i$ occurs. Conversely, if some $A_i$ occurs then the points are in a semicircle.",
      String.raw`The events $A_i$ are therefore disjoint (up to probability zero ties) and their union is the event 'in a semicircle'. Hence $$P(\text{in a semicircle})=\sum_iP(A_i)=\frac{n}{2^{n-1}}.$$ Check: $n=1,2$ give $1$, which is right.`,
      String.raw`Why disjoint: if two points both started semicircles that contain all points, there would be two gaps of length at least $\pi$ between consecutive points, but the gaps add up to $2\pi$, which allows only a tie.`,
      String.raw`(b) For $n=3$: $P(\text{in a semicircle})=\tfrac34$. The triangle contains the center iff no semicircle contains all three vertices, because if the center is outside the triangle a line through the center separates it from the triangle, putting the vertices on one side. So $P(\text{center inside})=1-\tfrac34=\tfrac14$. Equivalently the triangle is acute with probability $\tfrac14$.`,
      String.raw`(c) Wendel's theorem: for $n$ points chosen from a distribution on $\mathbb R^d$ that is symmetric about the origin (and in general position), $$P(\text{all in an open half-space})=2^{-(n-1)}\sum_{k=0}^{d-1}\binom{n-1}{k}.$$ For $d=2$ the sum is $1+(n-1)=n$, which recovers the circle result.`,
      String.raw`For the sphere $d=3$ and $n=4$: $2^{-3}\big(1+3+3\big)=\tfrac78$. So four points lie in a common hemisphere with probability $\tfrac78$, and the tetrahedron contains the center with probability $\tfrac18$.`
    ],
    answer: String.raw`(a) $\dfrac{n}{2^{n-1}}$. (b) The triangle contains the center with probability $\tfrac14$ (and is acute with probability $\tfrac14$). (c) The tetrahedron contains the center with probability $\tfrac18$.`,
    check: "Simulations with 1,000,000 trials gave 0.74989 for n = 3, 0.50017 for n = 4, 0.31253 for n = 5 and 0.01949 for n = 10, against 3/4, 1/2, 0.3125 and 0.01953. A direct test of 'triangle contains the center' gave 0.24997. Four random points on the sphere (300,000 trials, null vector of the 3 by 4 matrix having one sign) gave 0.1246 against 1/8 = 0.125. An acute-triangle test also gave 0.2499.",
    followups: [
      {
        question: "For n random points on the circle, what is the probability that the center lies inside their convex hull, and how large must n be to make this above 90 percent?",
        answer: [
          "It equals $1-n/2^{n-1}$: $n=3$ gives $0.25$, $n=4$ gives $0.5$, $n=5$ gives $0.6875$, $n=6$ gives $0.8125$, $n=7$ gives $0.8906$, $n=8$ gives $0.9375$.",
          "So n = 8 points are the first for which the center is inside the hull with probability above 90 percent. The probability tends to 1 exponentially fast in n.",
          "The same disjoint-events argument applies for any n, which is why this is a better route than integrating over the angles."
        ]
      },
      {
        question: "Why is the probability the same as the broken stick triangle probability of 1/4 in this setting?",
        answer: [
          "Cut the circle at the first point and unroll it: the other two points are two independent uniform positions on a segment, and the three arcs are the pieces of a broken stick.",
          "The triangle contains the center exactly when every arc is shorter than half the circle, the same as every piece being shorter than half the stick, which has probability 1/4.",
          "This shows the same structure under two different disguises: both reduce to spacings of uniform points, where the chance that a given spacing exceeds 1/2 is (1/2) to the power of the number of cut points."
        ]
      }
    ],
    pitfalls: "The interviewer wants the clockwise-semicircle event with the uniqueness argument, which gives n over 2^(n-1) with no integration. Common mistakes are to multiply the probabilities for different starting points as if they were independent, to double count configurations with overlapping semicircles, and to fix the first point and integrate over angles with inclusion-exclusion. Part (c) tests whether the candidate knows the general principle: 'center in the convex hull' is equivalent to 'not in any half-space'."
  },
  "iq:gamblers-ruin-and-drunkard": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Random walks · martingales · optional stopping",
    where: "Typical of quant trading, banking and AI research interviews (Jane Street, SIG, Goldman Sachs, DeepMind)",
    question: String.raw`A gambler starts with $k$ units and plays repeated independent rounds, winning 1 unit with probability $p$ and losing 1 unit with probability $q=1-p$, until his fortune reaches $N$ or $0$. (a) Find the probability of reaching $N$ before ruin, for $p\ne q$ and for $p=q=\tfrac12$. (b) In the fair case, show the expected number of rounds is $k(N-k)$, and find the expected duration in the biased case. (c) A drunkard stands $k$ steps from a cliff edge on an infinite line, stepping away from the cliff with probability $p$ and toward it with probability $q$. What is the probability that he eventually falls, and what is the expected time until he falls?`,
    hints: [
      String.raw`Condition on the first step. The hitting probability $h_k$ satisfies $h_k=p\,h_{k+1}+q\,h_{k-1}$ with $h_0=0$ and $h_N=1$. Look for solutions of the form $\lambda^k$, or find a martingale such as $(q/p)^{S_n}$.`,
      "For the duration, use a second martingale: in the fair case $S_n^2-n$, and in the biased case $S_n-(p-q)n$. Apply optional stopping at the exit time and use the exit distribution from part (a)."
    ],
    solution: [
      String.raw`Let $h_k$ be the probability of reaching $N$ before $0$ from $k$. First-step analysis gives $h_k=p\,h_{k+1}+q\,h_{k-1}$ for $0<k<N$, with $h_0=0$, $h_N=1$.`,
      String.raw`The characteristic equation $p\lambda^2-\lambda+q=0$ has roots $1$ and $\rho=q/p$. For $\rho\ne1$ the general solution is $h_k=A+B\rho^k$. The boundary conditions give $A=-B$ and $B=1/(\rho^N-1)$, hence $$h_k=\frac{1-\rho^k}{1-\rho^N},\qquad\rho=\frac qp.$$`,
      String.raw`Martingale check: $M_n=\rho^{S_n}$ is a martingale since $E[\rho^{\pm1}]=p\rho+q\rho^{-1}=q+p=1$. The stopping time is finite and $S_n$ stays in $[0,N]$, so optional stopping applies: $\rho^k=h\rho^N+(1-h)\cdot1$, which gives the same $h$.`,
      String.raw`Fair case $p=q$: the roots coincide, the solution is linear, and $h_k=k/N$. Equivalently $S_n$ itself is a martingale and $k=N\,h$. Example: $p=0.6$, $k=10$, $N=20$ gives $\rho=\tfrac23$ and $h=\frac{1-(2/3)^{10}}{1-(2/3)^{20}}=0.9830$.`,
      String.raw`(b) Fair case: $S_n^2-n$ is a martingale. Let $T$ be the exit time. Optional stopping (justified since $E[T]<\infty$ and increments are bounded) gives $E[S_T^2]=k^2+E[T]$. Since $S_T\in\{0,N\}$ and $P(S_T=N)=k/N$, $E[S_T^2]=N^2\cdot\frac kN=Nk$. Hence $$E[T]=Nk-k^2=k(N-k).$$ For $N=100$ and $k=30$ that is $2100$ rounds.`,
      String.raw`Biased case: $S_n-(p-q)n$ is a martingale, so $E[S_T]=k+(p-q)E[T]$. With $E[S_T]=N\,h_k$ we get $$E[T]=\frac{k-N\,h_k}{q-p}.$$ For $p=0.6$, $k=10$, $N=20$: $E[T]=\frac{10-20(0.9830)}{-0.2}=48.30$ rounds.`,
      String.raw`(c) Let the cliff sit at $0$ and the drunkard at $k$; take $N\to\infty$ in the ruin formula. If $p>q$ then $\rho<1$ and $1-h_k\to\rho^k$, so $$P(\text{falls})=\Big(\frac qp\Big)^k.$$ For $p=0.6$, $k=3$ that is $(2/3)^3=0.2963$. If $p\le q$, $P(\text{falls})=1$.`,
      String.raw`Expected time to fall: if $p<q$ (drift toward the cliff), Wald gives $E[T]=k/(q-p)$. If $p=q$ he falls with probability 1, but the expected time is infinite, consistent with $k(N-k)\to\infty$ as $N\to\infty$. If $p>q$ the expected time is infinite as well, since with positive probability he never falls. The fair walk has $P(T>n)\approx k\sqrt{2/(\pi n)}$, a heavy tail.`
    ],
    answer: String.raw`(a) $h_k=\dfrac{1-(q/p)^k}{1-(q/p)^N}$, and $k/N$ if $p=q$. (b) $E[T]=k(N-k)$ for the fair walk; $E[T]=\dfrac{k-Nh_k}{q-p}$ in general. (c) The drunkard falls with probability $(q/p)^k$ if $p>q$ and with probability 1 if $p\le q$; with drift toward the cliff the expected time is $k/(q-p)$, and in the fair case it is infinite.`,
    check: "Exact linear solves on the chain matched the formulas to 12 digits: p = 0.6, k = 10, N = 20 gave h = 0.98295 and E[T] = 48.295; the fair walk with k = 30, N = 100 gave 0.3 and 2100. Simulations (200,000 walks) gave 0.98305 and 48.29, and 0.2998 and 2093. For the cliff, 200,000 walks gave 0.2965 against (2/3)^3 = 0.2963 and 0.3677 against (0.45/0.55)^5 = 0.3666. A fair walker from k = 3 had fallen by 5000 steps in 96.5 percent of runs, close to 1 - 3 sqrt(2/(pi 5000)) = 96.6 percent.",
    followups: [
      {
        question: "A roulette player bets 1 unit on red at each spin (p = 18/38) starting with 100 units, aiming for 200. What is the chance with unit bets, and what is a better strategy?",
        answer: [
          String.raw`With unit bets, $\rho=20/18$ and $h=\frac{1-\rho^{100}}{1-\rho^{200}}=\frac{1}{1+\rho^{100}}\approx2.7\times10^{-5}$. The expected duration is about 1900 spins.`,
          "Bold play wins much more often in an unfavorable game: bet all 100 units at once, which succeeds with probability $18/38=0.474$. The house edge is charged per unit wagered, so you want to wager as little in total as possible.",
          "The general principle: when each bet has negative expectation, the total expected loss is proportional to the amount wagered, so bold play minimizes it. In a favorable game the opposite holds and small bets make success more likely."
        ]
      },
      {
        question: "For the fair walk, how long does the drunkard typically take to fall, given that the expected time is infinite?",
        answer: [
          String.raw`By the reflection principle, $P(T>n)\approx k\sqrt{2/(\pi n)}$ for large $n$. So the median fall time is of order $k^2$, but the tail decays only like $n^{-1/2}$.`,
          String.raw`A tail $P(T>n)\sim n^{-1/2}$ has an infinite mean because $\sum_nn^{-1/2}$ diverges. For $k=3$, the probability that he has still not fallen after 5000 steps is about $3\sqrt{2/(5000\pi)}=0.034$, and the simulation gave $0.035$.`,
          "The takeaway is that a random walk is recurrent, so it hits every level with probability 1, but it can take an extremely long time. That is why the expected duration of the unbounded problem is infinite although the walk always ends."
        ]
      }
    ],
    pitfalls: "The interviewer wants the recursion, the root (q/p), the martingale argument, and the duration formula k(N-k) derived through S_n^2 - n rather than recalled. Common errors are swapping p and q in the ratio, applying the formula when p = q (a 0/0 case that needs the linear solution), forgetting that in the unbounded cliff problem a drift away from the edge gives a positive chance of never falling, and claiming the fair drunkard falls in finite expected time. Mentioning bold play shows depth."
  },
  "iq:secretary-problem": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Optimal stopping · threshold rules",
    where: "Typical of quant trading and AI research interviews (Jane Street, Optiver, DeepMind, OpenAI)",
    question: "$n$ candidates are interviewed one at a time in a uniformly random order. After each interview you know only how the candidate ranks relative to those already seen, and you must immediately accept (ending the process) or reject forever. You succeed only if you accept the single best candidate overall. (a) Consider the rule 'reject the first $r-1$ candidates, then accept the first candidate who is better than all previous ones'. Find its success probability, and for large $n$ show that the best cutoff is $n/e$ with success probability $1/e$. (b) Find the exact optimal rule and success probability for small $n$, and for $n=100$. (c) Why are threshold rules optimal?",
    hints: [
      "Condition on the position $j$ of the overall best candidate. You accept it iff the best of the first $j-1$ candidates was among the first $r-1$ you rejected. What is the probability of that event?",
      String.raw`With $x=(r-1)/n$ and $t=j/n$ the sum becomes an integral $x\int_x^1\frac{dt}{t}=-x\ln x$. Maximize it. For exact small cases, use the sum $\frac{r-1}{n}\sum_{j=r}^n\frac1{j-1}$.`
    ],
    solution: [
      String.raw`Rule with cutoff $r\ge2$: observe (and reject) the first $r-1$ candidates, then accept the first candidate who beats all those seen so far. Condition on the best candidate being in position $j$ (probability $1/n$).`,
      String.raw`If $j<r$, you reject the best, so you lose. If $j\ge r$, you accept it iff no candidate in positions $r,\dots,j-1$ was a record, that is, iff the best of the first $j-1$ candidates sits in the first $r-1$ positions. By symmetry that has probability $\frac{r-1}{j-1}$.`,
      String.raw`Hence $$P_n(r)=\frac1n\sum_{j=r}^n\frac{r-1}{j-1}=\frac{r-1}{n}\sum_{j=r}^{n}\frac1{j-1}\qquad(r\ge2),$$ with $P_n(1)=\frac1n$.`,
      String.raw`Large $n$: set $x=r/n$. The sum is a Riemann sum of $\int_x^1\frac{dt}{t}$, so $P\to-x\ln x$. The derivative $-\ln x-1$ vanishes at $x=1/e$, where the value is $\frac1e\approx0.3679$. So skip about 37 percent and win with probability about 37 percent, regardless of $n$.`,
      String.raw`(c) Optimal rules stop only on a record, a candidate better than all earlier ones. Given a record at position $j$, it is the overall best with probability $j/n$. If you reject it and then follow the best threshold rule from then on, you win with probability $\frac jn\sum_{i=j+1}^{n}\frac1{i-1}$. The problem is monotone, so one-step lookahead is optimal: accept the record iff $\frac jn\ge\frac jn\sum_{i=j+1}^n\frac1{i-1}$, that is iff $$\sum_{i=j}^{n-1}\frac1i\le1.$$ The left side decreases in $j$, so the optimal rule is a threshold: accept the first record from position $r$ on, with $r$ the smallest $j$ satisfying this inequality.`,
      String.raw`(b) Exact values. For $n=3$, $r=2$ gives $P=\tfrac13(1+\tfrac12)=\tfrac12$; direct enumeration of the six orders confirms that 3 of 6 win. For $n=4$, $r=2$ gives $\tfrac14(1+\tfrac12+\tfrac13)=\tfrac{11}{24}$, while $r=3$ gives $\tfrac{5}{12}$, which is lower.`,
      String.raw`Optimal cutoffs and values: $n=5$: $r=3$, $\tfrac{13}{30}=0.4333$. $n=8$: $r=4$, $\tfrac{459}{1120}=0.4098$. $n=10$: $r=4$, $0.3987$. $n=100$: $r=38$ (reject the first 37), $0.3710$. $n=1000$: $r=369$, $0.3682$. The values decrease to $1/e=0.3679$.`,
      String.raw`Check $n=100$ with the inequality: $\sum_{i=38}^{99}\frac1i\approx0.976\le1$ but $\sum_{i=37}^{99}\frac1i\approx1.003>1$, so $r=38$, a bit above $n/e=36.8$.`
    ],
    answer: String.raw`The cutoff rule wins with probability $\frac{r-1}{n}\sum_{j=r}^n\frac1{j-1}\to-x\ln x$, maximized at $x=1/e$ with value $1/e\approx0.368$. Exactly: $n=3$: $1/2$, $n=4$: $11/24$, $n=5$: $13/30$, $n=8$: $0.4098$, $n=100$: $0.3710$ (reject the first 37).`,
    check: "A simulation of 200,000 sequences of n = 100 with cutoff r = 38 gave 0.3699 against the exact 0.3710. For n = 5, r = 3 the simulation gave 0.4318 against 13/30 = 0.4333. A search over all cutoffs for n = 1 to 1000 confirmed the optimal r by the harmonic sum condition (r = 38 for n = 100, r = 369 for n = 1000), and exact fractions were used for n up to 10.",
    followups: [
      {
        question: "Suppose instead of winning only with the best, you want to minimize the expected rank of the chosen candidate (rank 1 is best). Is the optimal expected rank small?",
        answer: [
          String.raw`This needs a dynamic program: if you accept a candidate with relative rank $j$ at step $i$, its expected final rank is $j\frac{n+1}{i+1}$. Backward induction on the expected cost-to-go gives $2.56$ for $n=10$, $3.60$ for $n=100$ and $3.83$ for $n=1000$.`,
          "The values converge to a finite limit of about 3.87 as n grows, so even with a million candidates you can expect to land within the top four on average, although the probability of getting the very best stays at 0.37.",
          "The two objectives give different optimal policies: the rank objective accepts earlier (not only records)."
        ]
      },
      {
        question: "Under the 1/e rule, what is the probability that you are forced to take the very last candidate, and how does it compare with the winning probability?",
        answer: [
          String.raw`You are forced to take the last candidate iff no record occurs after the cutoff, which means the overall best is among the rejected first $r-1$ candidates. That has probability $\frac{r-1}{n}\approx\frac1e\approx0.37$ (0.37 exactly for $n=100$, $r=38$).`,
          "So with probability about 37 percent you win, about 37 percent you are stuck with an arbitrary last candidate because the best was rejected, and the remaining 26 percent you accept a record that is not the best.",
          String.raw`With cutoff fraction $x$, the stuck probability is $x$ and the win probability is $-x\ln x$. They coincide exactly when $\ln x=-1$, that is at $x=1/e$, which is a nice consistency check on the optimum.`
        ]
      }
    ],
    pitfalls: "The interviewer wants the conditioning on the position of the best candidate, the factor (r-1)/(j-1), the integral -x ln x, and a justification of threshold rules via the record structure. Typical errors are optimizing the cutoff by integrating without the 1/(j-1) factor, claiming the success probability tends to 1 as n grows, and ignoring that only records should be accepted. Strong candidates also compute n = 3 by brute force (1/2) and say that 37 percent is a surprisingly high success rate for a problem that looks hopeless."
  },
  "iq:random-permutation-statistics": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Indicator variables · linearity of expectation · permutations",
    where: "Typical of quant trading and big tech interviews (Jane Street, Optiver, Google, Meta)",
    question: String.raw`Let $\sigma$ be a uniformly random permutation of $\{1,\dots,n\}$ with $n\ge2$. (a) Let $F$ be the number of fixed points, those $i$ with $\sigma(i)=i$. Find $E[F]$ and $\text{Var}(F)$. (b) What is the probability that $\sigma$ has no fixed points, and its limit as $n\to\infty$? (c) What is the expected number of cycles of $\sigma$, and its variance?`,
    hints: [
      String.raw`Write $F=\sum_iI_i$ with $I_i=1$ if $\sigma(i)=i$. You need $P(I_i=1)$ and $P(I_i=I_j=1)$. For the variance, compute $\text{Cov}(I_i,I_j)$ carefully.`,
      String.raw`For cycles, use the cycle containing element $i$: its length $L_i$ is uniform on $\{1,\dots,n\}$. A cycle of length $\ell$ is counted by each of its $\ell$ members, so the cycle count is $\sum_i1/L_i$.`
    ],
    solution: [
      String.raw`(a) $P(\sigma(i)=i)=\frac1n$, so $E[F]=n\cdot\frac1n=1$. For $i\ne j$, $P(\sigma(i)=i,\sigma(j)=j)=\frac{(n-2)!}{n!}=\frac1{n(n-1)}$.`,
      String.raw`Hence $\text{Cov}(I_i,I_j)=\frac1{n(n-1)}-\frac1{n^2}=\frac{1}{n^2(n-1)}$. There are $n(n-1)$ ordered pairs, so the covariances total $\frac1n$, and $$\text{Var}(F)=n\cdot\frac1n\Big(1-\frac1n\Big)+\frac1n=1-\frac1n+\frac1n=1.$$ So mean and variance are both 1 for every $n\ge2$.`,
      String.raw`Small-case check with $n=3$: the six permutations are the identity ($F=3$), three transpositions ($F=1$) and two 3-cycles ($F=0$). Then $E[F]=\frac{3+3+0}{6}=1$ and $E[F^2]=\frac{9+3+0}{6}=2$, so $\text{Var}(F)=2-1=1$, exactly as the general formula says. With $n=2$ the two permutations have $F=2$ and $F=0$, again mean 1 and variance 1.`,
      String.raw`Interpretation: a random permutation has on average one fixed point whatever $n$ is. More generally, the expected number of cycles of length exactly $\ell$ is $\frac1\ell$ for every $\ell\le n$, which sums to $H_n$ in part (c). The derangement probability $1/e$ is the chance that this Poisson-like count of fixed points happens to be zero.`,
      String.raw`(b) Inclusion-exclusion over the set of fixed positions: $P(\text{no fixed point})=\sum_{k=0}^n(-1)^k\binom nk\frac{(n-k)!}{n!}=\sum_{k=0}^{n}\frac{(-1)^k}{k!}$. This is the Taylor polynomial of $e^{-1}$, so $P\to e^{-1}\approx0.3679$ extremely fast: $n=5$ gives $\tfrac{11}{30}=0.3667$ and $n=10$ gives $0.367879$.`,
      String.raw`More generally $E\big[\binom Fk\big]=\binom nk\frac{(n-k)!}{n!}=\frac1{k!}$, which equals the factorial moments of a Poisson variable with mean 1. This is why $F$ is asymptotically Poisson(1), with mean and variance both 1, and $P(F=k)\to e^{-1}/k!$.`,
      String.raw`(c) Let $L_i$ be the length of the cycle containing $i$. Then $P(L_i=\ell)=\frac{(n-1)!}{(n-\ell)!}\cdot\frac{(n-\ell)!}{n!}=\frac1n$: choose the other $\ell-1$ cycle members in order, then permute the remaining elements arbitrarily. So $L_i$ is uniform on $\{1,\dots,n\}$.`,
      String.raw`The number of cycles $C$ satisfies $C=\sum_{i=1}^n\frac1{L_i}$ since each cycle of length $\ell$ is counted $\ell$ times with weight $1/\ell$. Taking expectations, $E[C]=n\cdot\frac1n\sum_{\ell=1}^n\frac1\ell=H_n\approx\ln n+0.5772$.`,
      String.raw`Variance: by the Feller (Chinese restaurant) construction, $C$ has the same law as a sum of independent Bernoulli variables $B_1,\dots,B_n$ with $P(B_k=1)=\frac1k$: element $k$ either starts a new cycle with probability $\frac1k$ or is inserted after one of the $k-1$ earlier elements. Hence $$\text{Var}(C)=\sum_{k=1}^n\frac1k\Big(1-\frac1k\Big)=H_n-H_n^{(2)}.$$ For $n=10$, $E[C]=2.929$ and $\text{Var}(C)=1.379$.`
    ],
    answer: String.raw`(a) $E[F]=1$ and $\text{Var}(F)=1$. (b) $P(\text{derangement})=\sum_{k=0}^n\frac{(-1)^k}{k!}\to\frac1e$. (c) $E[C]=H_n$ and $\text{Var}(C)=H_n-\sum_{k=1}^n k^{-2}$.`,
    check: "For n = 10 and 400,000 random permutations: the mean number of fixed points was 0.9966 and the variance 0.9972; the derangement frequency was 0.36876 against the exact 0.367879. For 100,000 permutations the number of cycles had mean 2.922 and variance 1.378 against H_10 = 2.929 and 1.379. The distribution of fixed points matched Poisson(1): 0.3688, 0.3688, 0.1828, 0.0607 for k = 0 to 3 against 0.3679, 0.3679, 0.1839, 0.0613.",
    followups: [
      {
        question: "What is the probability of exactly one fixed point, and why is it essentially equal to the derangement probability?",
        answer: [
          String.raw`Choose the fixed point in $n$ ways and make the other $n-1$ elements a derangement: $P(F=1)=\frac{n\,D_{n-1}}{n!}=\frac{D_{n-1}}{(n-1)!}=\sum_{k=0}^{n-1}\frac{(-1)^k}{k!}$.`,
          "This is the derangement probability for n - 1 elements, so P(F = 1) and P(F = 0) agree up to the last term of the alternating series, which is of order 1/n factorial. Both tend to 1/e, as Poisson(1) predicts, because P(F = 0) = P(F = 1) for Poisson with mean 1.",
          "The simulation with n = 10 gave 0.36882 for one fixed point and 0.36876 for none."
        ]
      },
      {
        question: "What is the expected number of left-to-right maxima in a random permutation, and how does it relate to the number of cycles?",
        answer: [
          String.raw`Position $j$ holds a left-to-right maximum iff its value is the largest among the first $j$ values, which has probability $\frac1j$ by symmetry. So $E[\text{maxima}]=\sum_{j=1}^n\frac1j=H_n$.`,
          "This equals the expected number of cycles because of the fundamental bijection between permutations written in cycle form (each cycle starting with its largest element) and permutations in one-line form, which maps cycles to left-to-right maxima.",
          "A simulation with n = 10 gave 2.927 against H_10 = 2.929. The mean number of records and cycles both grow like ln n, which is very slow: a random permutation of a million elements has only about 14 cycles."
        ]
      }
    ],
    pitfalls: "The interviewer wants linearity of expectation for the mean (no independence needed) and careful handling of the covariance in the variance. Common mistakes are to treat the indicators as independent (which would give variance 1 - 1/n, close but wrong) and to forget the pair count n(n-1). Another is to claim that the derangement probability depends strongly on n; it converges to 1/e super fast. The Feller coupling for the cycle count is the mark of a strong candidate."
  },
  "iq:uniform-order-statistics": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Order statistics · Beta distribution · exchangeable spacings",
    where: "Typical of quant trading and AI research interviews (Jane Street, Citadel, SIG, DeepMind)",
    question: String.raw`Draw three independent $\text{Uniform}(0,1)$ numbers and sort them as $U_{(1)}\le U_{(2)}\le U_{(3)}$. (a) Find $E[U_{(1)}]$, $E[U_{(2)}]$, $E[U_{(3)}]$ and the expected range $E[U_{(3)}-U_{(1)}]$. (b) For $n$ draws, show $E[U_{(k)}]=\frac{k}{n+1}$ without computing a density. (c) Find the variance of $U_{(k)}$ and the expected range of $n$ draws.`,
    hints: [
      "Add one extra independent uniform draw to the n draws, or equivalently cut the unit interval into n + 1 pieces with the n points. Are the n + 1 pieces exchangeable?",
      "The density of $U_{(k)}$ comes from a counting argument: one point near $x$, $k-1$ points below $x$ and $n-k$ above. It is a Beta distribution."
    ],
    solution: [
      String.raw`Density of $U_{(k)}$: choose which point is the $k$-th smallest ($n$ ways), which $k-1$ of the remaining points lie below it ($\binom{n-1}{k-1}$ ways), then $x^{k-1}$ for those below, $(1-x)^{n-k}$ for those above. So $$f_k(x)=\frac{n!}{(k-1)!\,(n-k)!}x^{k-1}(1-x)^{n-k},$$ the $\text{Beta}(k,n-k+1)$ density.`,
      String.raw`The mean of $\text{Beta}(a,b)$ is $\frac{a}{a+b}$, so $E[U_{(k)}]=\frac{k}{n+1}$. For $n=3$: $E[U_{(1)}]=\tfrac14$, $E[U_{(2)}]=\tfrac12$, $E[U_{(3)}]=\tfrac34$.`,
      String.raw`Expected range by linearity: $E[U_{(3)}-U_{(1)}]=\tfrac34-\tfrac14=\tfrac12$. Note the min and max are symmetric: $E[U_{(1)}]+E[U_{(3)}]=1$.`,
      String.raw`Sanity check with $n=2$: the minimum and maximum of two uniform draws have means $\tfrac13$ and $\tfrac23$, which is $\frac{k}{n+1}$ for $k=1,2$. The expected range is $\tfrac13=\frac{n-1}{n+1}$. Both match the formulas below, which makes the pattern easy to remember: the order statistics divide $[0,1]$ into $n+1$ equal expected gaps.`,
      String.raw`(b) Slick argument without densities: the $n$ points cut $[0,1]$ into $n+1$ spacings $S_0,\dots,S_n$. The spacing vector is exchangeable (it is uniform on the simplex), and $\sum S_i=1$, so $E[S_i]=\frac1{n+1}$. Then $U_{(k)}=S_0+\dots+S_{k-1}$ has mean $\frac{k}{n+1}$.`,
      "The exchangeability can be seen by wrapping the interval into a circle of circumference 1 and adding a marker at $0$. Then $n+1$ points sit on the circle in a uniformly random arrangement, and the $n+1$ arcs between consecutive points are symmetric under rotation.",
      String.raw`(c) The second moment of $\text{Beta}(a,b)$ gives $$\text{Var}(U_{(k)})=\frac{k(n+1-k)}{(n+1)^2(n+2)}.$$ For $n=3$: $\tfrac{3}{16\cdot5}=0.0375$ for the min and max and $\tfrac{4}{80}=0.05$ for the median. The median has the largest variance because it is the most free to move.`,
      String.raw`The range $R=U_{(n)}-U_{(1)}$ has $E[R]=\frac{n}{n+1}-\frac1{n+1}=\frac{n-1}{n+1}$, and in fact $R\sim\text{Beta}(n-1,2)$. For $n=5$ the expected range is $\tfrac23$ and for $n=10$ it is $\tfrac9{11}$. It tends to 1 slowly: the average gap to the end points is $\frac1{n+1}$ on each side.`
    ],
    answer: String.raw`$E[U_{(1)}],E[U_{(2)}],E[U_{(3)}]=\tfrac14,\tfrac12,\tfrac34$ and the expected range is $\tfrac12$. In general $E[U_{(k)}]=\frac k{n+1}$, $\text{Var}(U_{(k)})=\frac{k(n+1-k)}{(n+1)^2(n+2)}$ and $E[\text{range}]=\frac{n-1}{n+1}$.`,
    check: "A simulation of 1,000,000 triples gave means 0.25021, 0.50034, 0.74992, a mean range of 0.49971 and variances 0.03755, 0.05001, 0.03740 against 0.0375, 0.05, 0.0375. For n = 5 and n = 10 the simulated mean ranges were 0.66657 and 0.81812 against 2/3 and 9/11. The sum of the expected k/(n+1) over k is n/2, matching the mean of n uniforms.",
    followups: [
      {
        question: "What is the probability that the median of three uniform draws lies between 1/3 and 2/3?",
        answer: [
          String.raw`The median has the $\text{Beta}(2,2)$ density $6x(1-x)$ and CDF $F(x)=3x^2-2x^3$.`,
          String.raw`$F(\tfrac23)=3\cdot\tfrac49-2\cdot\tfrac8{27}=\tfrac{20}{27}$ and $F(\tfrac13)=\tfrac13-\tfrac2{27}=\tfrac7{27}$. So $P=\tfrac{13}{27}\approx0.4815$, a little below 1/2: the median of three is more concentrated around 1/2 than a single draw, for which the probability would be $\tfrac13$.`,
          "A simulation of 1,000,000 triples gave 0.4827. A single uniform lands in that middle third with probability 1/3, so the median of three concentrates noticeably more mass in the middle."
        ]
      },
      {
        question: "You observe n independent draws from Uniform(0, theta) with unknown theta. Compare estimators based on the maximum with twice the sample mean.",
        answer: [
          String.raw`For the maximum $M$, $E[M]=\frac{n}{n+1}\theta$, so $\frac{n+1}{n}M$ is unbiased. Its variance is $\frac{\theta^2}{n(n+2)}$.`,
          String.raw`Twice the sample mean is also unbiased, with variance $4\cdot\frac{\theta^2}{12n}=\frac{\theta^2}{3n}$. For $n=5$ the variances are $\theta^2/35$ and $\theta^2/15$, so the max-based estimator is more than twice as precise. Its error shrinks like $1/n$ rather than $1/\sqrt n$.`,
          "The simulation with n = 5 and theta = 1 gave variances 0.02852 and 0.06656, matching 1/35 = 0.02857 and 1/15 = 0.06667. This is the continuous version of the German tank problem."
        ]
      }
    ],
    pitfalls: "The interviewer wants either the Beta density or the exchangeable spacings argument, and the sanity check that the expected order statistics are equally spaced at k/(n+1). Common mistakes are to answer 1/3 for the expected minimum by dividing by n instead of n + 1, and to forget that the range expectation follows from linearity with no joint density. Candidates who connect the maximum to estimation (German tank, unbiased scaling by (n+1)/n) show practical insight."
  },
  "iq:bayesian-double-headed-coin": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Bayes theorem · posterior predictive",
    where: "Typical of quant trading and AI research interviews (Jane Street, SIG, Optiver, DeepMind, Anthropic)",
    question: "A jar contains 1000 coins. 999 are fair and one is double-headed. You pick a coin uniformly at random, flip it 10 times, and see 10 heads. (a) What is the probability that you hold the double-headed coin? (b) What is the probability that the next flip is heads? (c) How many consecutive heads would make you at least 99 percent sure?",
    hints: [
      "Use odds form. Prior odds for double-headed versus fair are $1:999$. Multiply by the likelihood ratio, the probability of the data under each hypothesis: $1$ for the double-headed coin and $2^{-10}$ for a fair coin.",
      "For the next flip, average over the two hypotheses using the posterior probabilities, not the prior."
    ],
    solution: [
      String.raw`Let $D$ be the event that the coin is double-headed and $E$ the event of 10 heads. $P(D)=\frac1{1000}$, $P(E\mid D)=1$ and $P(E\mid D^c)=2^{-10}=\frac1{1024}$.`,
      String.raw`Bayes: $$P(D\mid E)=\frac{P(E\mid D)P(D)}{P(E\mid D)P(D)+P(E\mid D^c)P(D^c)}=\frac{\frac1{1000}}{\frac1{1000}+\frac{999}{1000}\cdot\frac1{1024}}=\frac{1024}{1024+999}=\frac{1024}{2023}.$$`,
      String.raw`That is $0.5062$. In odds form: prior odds $1:999$ times likelihood ratio $1024$ gives posterior odds $1024:999$, just over even. Ten heads are almost as likely to come from the lone trick coin as from any of the 999 fair ones, because $999/1024\approx0.98$.`,
      String.raw`(b) The next flip is heads with probability $1$ if the coin is double-headed and $\tfrac12$ if it is fair. By the law of total probability, using the posterior, $$P(H)=\frac{1024}{2023}\cdot1+\frac{999}{2023}\cdot\frac12=\frac{2048+999}{4046}=\frac{3047}{4046}\approx0.7531.$$`,
      String.raw`The common error is to say $\tfrac12$ (the flips look independent) or $1-2^{-10}$ (ignoring the prior). The flips are independent only given the coin, and the earlier flips carry information about which coin it is.`,
      String.raw`(c) After $k$ heads the posterior probability is $\frac{2^k}{2^k+999}$. Requiring at least $0.99$ means $2^k\ge99\cdot999=98901$. Since $2^{16}=65536$ is too small and $2^{17}=131072$ suffices, $k=17$ heads are needed: the probability is $0.9849$ after 16 heads and $0.9924$ after 17.`,
      String.raw`Rule of thumb: each head doubles the odds, so with prior odds $1:1000$ roughly 10 heads bring the odds to even and about 7 more are needed to reach $100:1$. The cost of a rare hypothesis is measured in bits of evidence, $\log_2 1000\approx10$.`,
      "Interview delivery: state the hypotheses and prior first, give the likelihood of the data under each, then write the posterior odds. Finish by sanity-checking the extremes, since with zero heads the posterior stays at its prior of 1/1000 and with many heads it tends to 1. Saying out loud that the answer for (b) lies between the fair value of one half and one confirms the arithmetic quickly."
    ],
    answer: String.raw`(a) $\dfrac{1024}{2023}\approx0.506$. (b) $\dfrac{3047}{4046}\approx0.753$. (c) 17 consecutive heads.`,
    check: "A simulation of 20,000,000 random coin draws with 10 flips each produced 39,452 runs of ten heads. In those runs, the coin was double-headed 50.84 percent of the time (exact 50.62 percent, standard error about 0.25 points) and the next flip was heads 75.21 percent of the time (exact 75.31 percent). The posterior table 2^k/(2^k + 999) gave 0.9849 at k = 16 and 0.9924 at k = 17.",
    followups: [
      {
        question: "Suppose instead the coin has an unknown bias p with a uniform prior, and you see 10 heads. What is the probability that the next flip is heads, and why does it differ from 3047/4046?",
        answer: [
          String.raw`With a uniform prior the posterior for $p$ is $\text{Beta}(11,1)$, and the predictive probability of heads is its mean $\frac{11}{12}\approx0.9167$ (Laplace's rule of succession).`,
          "The answer differs because the model differs: here the hypotheses are 'exactly fair' versus 'always heads', with a strong prior mass on exactly fair, so the posterior is a two-point mixture. The uniform prior spreads mass over all biases, so high biases are plausible.",
          "In interviews the important step is to state the model: the prior on hypotheses drives the answer, and the data cannot rescue a poorly chosen prior."
        ]
      },
      {
        question: "After the 10 heads, the 11th flip lands tails. What is the posterior probability that the coin is double-headed, and how would the answer change if the rare coin were only nearly always heads?",
        answer: [
          "A single tail has probability zero under the double-headed coin, so the posterior probability of the double-headed coin drops to exactly 0.",
          "This is the asymmetry of evidence: ten heads raise the odds by a factor of 1024, but one tail refutes the double-headed hypothesis completely. A hypothesis that assigns a small but nonzero probability to the data is reduced, not eliminated.",
          String.raw`Suppose the rare coin lands heads with probability $0.999$ instead. Ten heads multiply its odds by $\frac{0.999^{10}}{2^{-10}}\approx1014$, and one tail by $\frac{0.001}{0.5}=0.002$. The posterior odds are then $\frac1{999}\cdot1014\cdot0.002\approx0.002$, about 0.2 percent. So a model that allows a rare tail survives one tail only as a long shot.`
        ]
      }
    ],
    pitfalls: "The interviewer wants Bayes with a correct prior (1/1000, not 1/2), the posterior predictive in (b), and the odds-form shortcut. The classic mistakes are to report 1 - 2^-10 (the likelihood without the prior), to say the next flip is a fair 1/2, and to treat the flips as unconditionally independent. Strong candidates also point out that the posterior is close to even because the prior odds 1:999 nearly cancel the evidence factor 1024."
  },
  "iq:market-making-three-dice": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Market making · Bayesian updating · adverse selection",
    where: "Typical of quant trading interviews (Jane Street, Optiver, SIG, IMC, Citadel Securities)",
    question: "I roll three fair six-sided dice behind a screen. The contract settles at the sum of the three dice, and you must quote a bid and an offer: you buy from me at your bid and sell to me at your offer, one lot at a time. (a) Where is fair value, how uncertain is the sum, and what determines how wide your market should be? (b) I buy one lot at your offer. How do you move your quotes? (c) I then show you that one die is a 6 and keep trading. How do you re-quote? (d) Explain adverse selection and quantify it in a simple model.",
    hints: [
      "Fair value is the expectation of the sum and risk is its standard deviation. Think of the spread as compensation for two things: the risk you carry and the chance that the person trading against you knows something.",
      String.raw`Model a fraction $\pi$ of counterparties as informed about one die (they buy when their conditional expectation $7+d$ exceeds your offer) and the rest as uninformed traders who buy or sell with equal probability. Set the offer to the expected value of the sum given that someone bought.`
    ],
    solution: [
      String.raw`(a) A die has mean $\tfrac72$ and variance $\tfrac{35}{12}$. For three independent dice $E[S]=10.5$ and $\text{Var}(S)=\tfrac{35}{4}=8.75$, so $\text{sd}(S)=2.96$. The sum ranges over $3,\dots,18$ and is bell-shaped: $P(S\in\{10,11\})=\tfrac14$ and $P(S\ge14)=\tfrac{35}{216}\approx0.16$. A reasonable mental market is centered at 10.5 with width of order one, wide enough to cover costs and information, narrow enough to attract flow.`,
      String.raw`Against purely uninformed flow, selling at 11 earns $11-10.5=0.5$ per lot, but the outcome of one lot has standard deviation $2.96$, so the edge is small relative to the noise. With $n$ independent rolls, the profit is positive with probability about $\Phi\big(0.5\sqrt n/2.96\big)$: $n=25$ gives 80 percent and $n=100$ gives 95.5 percent. Risk, not expectation, limits the size you should trade.`,
      String.raw`(d) Adverse selection first, because the answers to (b) and (c) rely on it. Suppose a fraction $\pi$ of counterparties are informed and know one die $d$, so their fair value is $7+d$, between 8 and 13. They buy if $7+d>$ ask and sell if $7+d<$ bid. The rest are uninformed and buy or sell with probability $\tfrac12$ each, ignoring value.`,
      String.raw`A competitive market maker sets the offer equal to the expected sum given that someone buys, $a=E[S\mid\text{buy}]$ (this is the Glosten-Milgrom zero-profit condition), and by symmetry the bid is $21-a$. If informed buyers are exactly those with $d\ge k$, then $$a=\frac{\frac{1-\pi}{2}\cdot10.5+\frac\pi6\sum_{d\ge k}(7+d)}{\frac{1-\pi}{2}+\frac\pi6(7-k)}.$$ The set must be self-consistent: $7+k>a\ge7+k-1$.`,
      String.raw`For $\pi=0.3$ only $k=4$ is consistent: $a=\frac{0.35\cdot10.5+0.05\,(11+12+13)}{0.35+0.15}=\frac{5.475}{0.5}=10.95$. So the market is $10.05$ at $10.95$, width $0.9$. Other cases: $\pi=0.1$ gives $10.35/10.65$, $\pi=0.2$ gives $10.2/10.8$, and $\pi=0.5$ gives $9.7/11.3$ (informed buyers $d\ge5$). The width grows roughly linearly with the share of informed flow.`,
      String.raw`Decomposition at $\pi=0.3$: 70 percent of buys are uninformed and earn $10.95-10.5=0.45$; 30 percent are informed, with average sum $12$, and lose $12-10.95=1.05$. Net: $0.7\cdot0.45-0.3\cdot1.05=0$. The spread exists to transfer the informed losses onto the uninformed.`,
      "(b) A buy is evidence for a higher sum. In the model, the posterior mean of $S$ after a buy is exactly the ask, $10.95$, up $0.45$ from $10.5$. So you move your whole market up by about half the width, not just the offer, e.g. to $10.5/11.4$, and you stay alert that the same information may produce more buyers. Inventory is a separate effect: being short one lot, you also lean higher to buy it back.",
      String.raw`(c) Given one die is 6, $S=6+X_2+X_3$ with $E[S]=13$ and $\text{Var}(S)=\tfrac{35}{6}=5.83$, $\text{sd}=2.42$. Fair value jumps by $2.5$, far more than any plausible width, so the old market $10/11$ is stale: leaving it up means selling for 11 a contract worth 13, a loss of 2 per lot. Re-quote around 13.`,
      "Does the width shrink? The total standard deviation falls from $2.96$ to $2.42$, so the risk component shrinks. But the information component does not: an informed trader who knows one of the two remaining dice has a fair value $9.5+d$, whose spread is the same as before. In the model the width stays $0.9$, giving $12.55/13.45$. If the person revealing the die chose which one to show, treat the choice itself as a signal: they would show a high die only if it helps them."
    ],
    answer: "Fair value $10.5$, variance $35/4$, standard deviation $2.96$. In a simple Glosten-Milgrom model with 30 percent informed flow the market is $10.05/10.95$; after a buy you recenter near $10.95$; after a die is revealed as 6 fair value becomes $13$ with standard deviation $2.42$, and the width, set by adverse selection, does not shrink with the variance.",
    check: "A simulation of 1,000,000 rolls gave an average profit of 0.4953 for selling at 11 with a standard deviation of 2.961, and a revealed 6 gave a mean of 12.999 and a standard deviation of 2.416. An informed buyer buying when a die shows at least 5 faced a mean sum of 12.505 (loss 1.505 against a 11 offer). Scanning all candidate informed sets confirmed that only k = 4 is self-consistent at pi = 0.3 (ask 10.95) and only k = 5 at pi = 0.5 (ask 11.3). 100 independent rolls sold at 11 lost money in 4.5 percent of 200,000 trials against 4.5 percent from the normal approximation.",
    followups: [
      {
        question: "You sell 100 lots at 11 and settle against the same roll of three dice. How is the risk different from selling one lot on each of 100 separate rolls?",
        answer: [
          String.raw`Per lot the expected profit is $0.5$. Selling 100 lots on the same roll multiplies everything by 100: expected profit $50$, standard deviation $296$. You lose money whenever $S\ge12$, which has probability $\tfrac{81}{216}=37.5$ percent.`,
          String.raw`Selling one lot on each of 100 independent rolls gives expected profit $50$ and standard deviation $29.6$, so the chance of a loss is about $\Phi(-1.69)=4.5$ percent (simulated 4.49 percent).`,
          "Diversification needs independent risks. Fills against the same underlying are perfectly correlated, so size limits matter: the 'law of large numbers' argument only applies across different, independent contracts."
        ]
      },
      {
        question: "You quoted for 30 percent informed flow, but the true informed share is 50 percent. What does that cost per fill, and what should you learn from it?",
        answer: [
          String.raw`Your ask $10.95$ attracts informed traders with $d\ge4$ (values 11, 12, 13). With 50 percent informed flow, the weights are $0.25$ for uninformed buyers (mean sum 10.5) and $0.25$ in total for informed buyers (mean sum 12), so $E[S\mid\text{buy}]=11.25$.`,
          "You sell at 10.95 something worth 11.25, so you lose 0.30 per fill on average. You can detect this by watching your trades: consistent losses right after fills mean flow is more informed than assumed.",
          "Practitioners therefore widen after fills that keep going against them, and sizing and widths are adjusted by monitoring post-trade price moves (markouts), because the informed share cannot be observed directly."
        ]
      }
    ],
    pitfalls: "The interviewer wants a numerate answer fast: mean 10.5, variance 35/4, and then a discussion of risk versus information. The key insight is that quotes move because of information, in both directions together, not only the side that traded; and that after a revealed 6 the whole market recenters at 13. Typical mistakes are to quote the same market after the die reveal, to widen only one side after a trade, to treat 100 fills on one roll as diversified, and to ignore why someone would be trading against you. Strong candidates name adverse selection and describe a clean calculation of it."
  },
  "iq:inspection-paradox-buses": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Renewal theory · length-biased sampling",
    where: "Typical of quant trading, big tech and AI research interviews (Jane Street, Google, Meta, DeepMind)",
    question: String.raw`Buses arrive as a Poisson process with a mean gap of 10 minutes. You arrive at a time independent of the buses. (a) What is your expected wait for the next bus? Many people answer 5 minutes; explain why that is wrong here. (b) For gaps with a general distribution (mean $\mu$, second moment $E[X^2]$), show that the expected wait is $\frac{E[X^2]}{2E[X]}$. (c) Explain the connection to length-biased sampling and give an example from data analysis.`,
    hints: [
      "The gaps are exponential, which is memoryless. What does that say about the time until the next bus, no matter when you arrive?",
      "For a general renewal process, the gap you land in is chosen with probability proportional to its length. Then your position within that gap is uniform."
    ],
    solution: [
      String.raw`(a) Poisson arrivals with rate $\frac1{10}$ per minute have independent exponential gaps with mean 10. The exponential distribution is memoryless: whatever has happened since the last bus, the remaining time to the next bus is again exponential with mean 10. The time you arrive is independent of the process, so your expected wait is $10$ minutes, not 5.`,
      "The paradox: if buses ran like clockwork every 10 minutes, a random arrival would wait $5$ minutes. Randomness lengthens the average wait because you are more likely to land in a long gap.",
      String.raw`(b) General renewal process with gap density $f$, mean $\mu=E[X]$. A uniformly random time falls into a given gap with probability proportional to its length. So the gap containing you has the length-biased density $$f^*(x)=\frac{x\,f(x)}{\mu}.$$`,
      String.raw`Given that you landed in a gap of length $x$, your position within it is uniform and the expected remaining time is $x/2$. Averaging over the length-biased gap, $$E[\text{wait}]=\int_0^\infty\frac x2\cdot\frac{x f(x)}{\mu}\,dx=\frac{E[X^2]}{2\mu}=\frac{\mu^2+\sigma^2}{2\mu}=\frac\mu2\big(1+\text{CV}^2\big),$$ where $\sigma^2$ is the variance and $\text{CV}=\sigma/\mu$.`,
      String.raw`Check the cases. Deterministic gaps ($\sigma=0$): $\frac\mu2=5$. Exponential gaps ($\sigma=\mu=10$, $E[X^2]=200$): $\frac{200}{20}=10$, which agrees with the memoryless argument in (a). Gaps equal to 5 or 15 with probability $\tfrac12$ each: $E[X]=10$, $E[X^2]=125$, so the wait is $\frac{125}{20}=6.25$.`,
      "For the exponential case the gap you land in has mean $E[X^2]/E[X]=20$ minutes, twice the average gap. The wait until the next bus (10) and the time since the previous bus (also 10, by time reversal) add up to 20: you always land in a gap twice as long as typical.",
      String.raw`(c) The inspection paradox is a form of length-biased (size-biased) sampling: when items are sampled with probability proportional to their size, the sampled size has mean $E[X^2]/E[X]\ge E[X]$ with equality only if all sizes are equal. The wait is half of that biased mean.`,
      String.raw`Examples: the average class size seen by a randomly chosen student exceeds the average class size over classes. With class sizes $10,10,10,10,100$, the average per class is 28, but the average per student is $\frac{4\cdot100+100^2}{140}=74.3$. Likewise, the average number of friends of a friend exceeds the average number of friends (the friendship paradox), and a user-level sample of session lengths overrepresents long sessions.`
    ],
    answer: String.raw`(a) $10$ minutes. (b) $E[\text{wait}]=\dfrac{E[X^2]}{2E[X]}=\dfrac\mu2\big(1+\text{CV}^2\big)$: 5 for regular buses, 10 for Poisson, 6.25 for gaps of 5 or 15. (c) Sampling by time or by item size overrepresents large units, so the biased mean is $E[X^2]/E[X]$.`,
    check: "Simulations of the renewal process with an observer arriving at a uniform time gave waits of 10.006 (exponential gaps, mean 10; the gap containing the observer averaged 20.13), 5.026 (deterministic gaps), 6.280 (gaps equal to 5 or 15; formula 6.25) and 6.682 (uniform gaps on 0 to 20; formula 6.667). The class-size example gave 28 against 74.29 by the formula sum s^2 / sum s.",
    followups: [
      {
        question: "Buses have gaps equal to 5 or 15 minutes with equal probability. What fraction of arrivals land in a 15-minute gap, and what is the expected wait?",
        answer: [
          String.raw`The gap lengths are equally likely per gap, but a random arrival lands in a 15-minute gap with probability $\frac{15\cdot\frac12}{5\cdot\frac12+15\cdot\frac12}=\frac{15}{20}=75$ percent, by length bias.`,
          String.raw`Expected wait: $0.75\cdot\frac{15}2+0.25\cdot\frac52=5.625+0.625=6.25$ minutes, which equals $\frac{E[X^2]}{2E[X]}=\frac{125}{20}$. The simulation gave 6.28.`,
          "Even though buses come every 10 minutes on average, three quarters of riders see the long gap."
        ]
      },
      {
        question: "Suppose you survey students about their class size and want the true average class size. How can you correct for length bias?",
        answer: [
          String.raw`Each student reports the size $s$ of her class, and a class of size $s$ is reported $s$ times, so the observed sizes have the length-biased distribution. The plain average estimates $\frac{\sum s^2}{\sum s}$, which is $74.3$ in the example above rather than $28$.`,
          String.raw`Weight each observation by $1/s$ (inverse probability weighting): $\frac{\sum_{\text{students}}1}{\sum_{\text{students}}1/s}$ is the harmonic mean of the reported sizes. Since $\sum_{\text{students}}\frac1s=\#\text{classes}$ and the number of students is $\sum s$, this equals $\frac{\sum s}{\#\text{classes}}=28$.`,
          "The same fix applies to any size-biased sample: sessions sampled by users, tickets sampled by customers, or incident durations sampled at a random time. Always ask how the sample was drawn."
        ]
      }
    ],
    pitfalls: "The interviewer wants memorylessness for the Poisson case and the length-biased density x f(x)/mu for the general case, then the formula E[X^2]/(2 E[X]) with sanity checks at the deterministic and exponential extremes. Common mistakes are to answer 5 minutes by assuming you arrive at the midpoint of an average gap, to average the mean gap rather than a length-biased gap, and to miss the same effect in data sampling. The data example, with the weighting fix, is what separates strong candidates."
  },
  "iq:put-call-parity-arbitrage": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Derivatives pricing · no-arbitrage",
    where: "Typical of quant trading and bank strats interviews (Optiver, SIG, Jane Street, Goldman Sachs)",
    question: "A non-dividend-paying stock trades at 100. European options on it with strike 100 and expiry in one year are quoted at 8 for the call and 2 for the put. The continuously compounded risk-free rate is 5% per year, and you can borrow and lend at that rate with no frictions. (a) What does put-call parity say the call-minus-put price should be? Is there an arbitrage? If so, construct it, give the payoff table at expiry for every stock price, and state the guaranteed profit today and at expiry. (b) The options are now American. Which parts of the argument survive? Derive the correct bounds on the call-minus-put price. (c) The stock instead pays a known dividend of 3 in six months. How does parity change, and can an American call now be worth more than the European one?",
    hints: [
      "Compare two portfolios with the same payoff at expiry: a long call plus cash $Ke^{-rT}$ against a long put plus one share. Evaluate both for $S_T<K$ and $S_T>K$.",
      "The call is too expensive relative to the put. So sell the call, buy the put, and hold the stock. The stock must be financed by borrowing exactly the present value of the strike.",
      "For American options, early exercise destroys equality, so aim for two inequalities. Use the fact that an American call on a non-dividend stock is never exercised early, and that an American put is worth at least the European put."
    ],
    solution: [
      String.raw`Parity. Portfolio A: long one call and cash $Ke^{-rT}$. Portfolio B: long one put and one share. At expiry A is worth $(S_T-K)^++K$ and B is worth $(K-S_T)^++S_T$. Both equal $\max(S_T,K)$, so by no-arbitrage they cost the same today: $$C-P=S-Ke^{-rT}.$$`,
      "Numbers: $Ke^{-rT}=100e^{-0.05}=95.1229$, so the fair difference is $100-95.1229=4.8771$. The market difference is $8-2=6$. The call is overpriced relative to the put by $6-4.8771=1.1229$, so there is an arbitrage.",
      "Construction. Sell the call (receive 8), buy the put (pay 2), buy one share (pay 100), and borrow $Ke^{-rT}=95.1229$ (receive 95.1229). Net cash today: $8-2-100+95.1229=+1.1229$. The position is a synthetic short forward on the stock against a long stock, which is flat in every state.",
      String.raw`Payoff at expiry, after repaying the loan of 100 (the borrowed 95.1229 grows to exactly 100 at 5%): if $S_T\le100$ the call expires worthless, the put pays $100-S_T$, the share is worth $S_T$, so the total is $0+(100-S_T)+S_T-100=0$. If $S_T>100$ the call costs you $S_T-100$, the put is worthless, so the total is $-(S_T-100)+0+S_T-100=0$. Every state gives zero, so you keep the 1.1229 received today, or $1.1229e^{0.05}=1.1805$ at expiry.`,
      String.raw`Frictions. The edge is 1.12 per share, which must beat bid-ask spreads on three instruments and the borrow spread. Equivalently, the quotes imply a financing rate: solving $100-8+2=Ke^{-r'T}$ gives $94=100e^{-r'}$, so $r'=-\ln 0.94=6.19\%$. The trade pays only if you can fund below 6.19%.`,
      String.raw`American options, upper bound. With no dividends, an American call is never exercised early, because $C\ge S-Ke^{-rT}>S-K$ for $r>0$: selling the call is always better than exercising. So $C_A=C_E$. An American put can be exercised early, so $P_A\ge P_E$. Hence $C_A-P_A\le C_E-P_E=S-Ke^{-rT}$.`,
      String.raw`American options, lower bound. Suppose $C_A-P_A<S-K$. Buy the call, write the put, short the stock and lend $K$. Cash now: $-C_A+P_A+S-K>0$. If the put holder exercises at time $\tau$, you buy the stock at $K$ to close the short; your loan has grown to $Ke^{r\tau}\ge K$, so you keep the call and a cash surplus. If nobody exercises, at expiry you hold $(S_T-K)^+-(K-S_T)^+=S_T-K$ from the options, owe $S_T$ on the short, and own $Ke^{rT}$, a net $K(e^{rT}-1)\ge0$. This contradicts no-arbitrage, so $$S-K\le C_A-P_A\le S-Ke^{-rT}.$$ A binomial tree with 2000 steps and volatility 20% gives $C_A=10.45$ and $P_A=6.09$, so $C_A-P_A=4.36$, inside $[0,4.877]$.`,
      String.raw`Dividends. Holders of the stock receive the dividend but option holders do not, so the stock leg must be replaced by stock minus the present value of dividends: $$C-P=S-PV(D)-Ke^{-rT},\qquad PV(D)=3e^{-0.05\cdot0.5}=2.9259.$$ The fair difference is $1.9511$, and the market's 6 is even more mispriced. Use the same trade, borrowing $Ke^{-rT}+PV(D)$; the dividend you collect repays the extra loan. Ignoring the dividend would have misstated the fair gap by 2.93.`,
      String.raw`With discrete dividends, an American call may be worth more than its European twin, because exercising just before the ex-dividend date captures the dividend and the time value of the strike is small relative to it. The bounds become $S-PV(D)-K\le C_A-P_A\le S-Ke^{-rT}$, here $-2.93\le C_A-P_A\le4.88$.`
    ],
    answer: String.raw`Parity requires $C-P=S-Ke^{-rT}=4.877$, but the market shows 6, so sell the call, buy the put, buy the stock and borrow 95.123. The payoff is exactly 0 in every state, locking in 1.123 today (1.181 at expiry). For American options parity becomes the inequality $S-K\le C_A-P_A\le S-Ke^{-rT}$. With a 3 dividend at six months, $C-P=S-PV(D)-Ke^{-rT}=1.951$ and early exercise of the call just before the ex-date can become optimal.`,
    check: "I recomputed parity exactly: 100 - 100e^-0.05 = 4.87706, mispricing 1.12294, profit at expiry 1.18052. A Black-Scholes call at 20% volatility (10.4506) and put (5.5735) satisfy parity to machine precision. A 2000-step CRR tree gave an American put of 6.0900 and an American call of 10.4496, so C_A - P_A = 4.360, inside the bounds [0, 4.877]. The break-even borrow rate is 6.1875%; at 6% borrowing the profit shrinks to 0.176.",
    followups: [
      {
        question: "You can lend at 4% but only borrow at 6.5%. Is the arbitrage still there, and what rate do the option quotes imply?",
        answer: [
          "The trade needs a loan of $Ke^{-r_bT}$, so only the borrow rate matters. At 6.5% the loan is $100e^{-0.065}=93.7067$ and the net cash today is $8-2-100+93.7067=-0.2933<0$, so the arbitrage is gone: the trade now loses money.",
          String.raw`The quotes imply the break-even rate $r'=-\ln(0.94)=6.19\%$. In practice desks read the implied rate off put-call parity as a measure of funding cost, and a persistent gap between it and repo or OIS signals borrow constraints or hard-to-borrow stock.`,
          "The reverse trade (buy the call, sell the put, short the stock, lend) is the one that needs lending at a high rate or short-selling the stock, which is why parity violations on hard-to-borrow names can persist."
        ]
      },
      {
        question: "Prove that an American call on a non-dividend stock should never be exercised early, and say exactly where the proof breaks with a dividend.",
        answer: [
          String.raw`If you exercise at time $t<T$ you receive $S_t-K$. Not exercising and holding the option is worth at least the European value, which satisfies $C_t\ge S_t-Ke^{-r(T-t)}>S_t-K$ whenever $r>0$. The difference $K(1-e^{-r(T-t)})$ is the interest earned by delaying the payment of the strike, and the insurance value of the optionality is extra.`,
          String.raw`With a dividend $D$ paid before expiry, the bound becomes $C_t\ge S_t-D-Ke^{-r(T-t)}$ only after the ex-date. Right before it, the share price still contains the dividend, and exercising lets you collect it. If $D$ exceeds the interest on the strike plus the remaining time value, early exercise is optimal.`,
          "Early exercise of a call is therefore only rational just before an ex-dividend date. An American put, in contrast, may be exercised early even without dividends, because the strike money can earn interest."
        ]
      }
    ],
    pitfalls: "Interviewers check that you pick the right direction (sell the expensive leg), that you state the financing leg precisely as the present value of the strike, and that you present the payoff in both states. The classic slip is writing the parity with $K$ instead of $Ke^{-rT}$, or forgetting that dividends enter parity as a present value. For American options, candidates often claim equality is preserved; the correct answer is two inequalities, derived by arbitrage. Strong candidates mention financing, borrow and transaction costs, and that real arbitrage margins are on the order of a cent, not a dollar."
  },
  "iq:gbm-ito-median-vs-mean": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Stochastic calculus · log-normal distributions",
    where: "Typical of quant trading and bank quant interviews (Jane Street, Citadel, Two Sigma, JPMorgan)",
    question: String.raw`A stock follows geometric Brownian motion $dS_t=\mu S_t\,dt+\sigma S_t\,dW_t$ with $S_0=100$, $\mu=10\%$ and $\sigma=30\%$ per year. (a) Use Ito's lemma to find $d\ln S_t$ and the distribution of $S_T$. (b) For $T=2$ years compute $E[S_T]$, the median of $S_T$, $\operatorname{sd}(S_T)$, and the probabilities $P(S_T<S_0)$ and $P(S_T>E[S_T])$. (c) Explain volatility drag: why the long-run growth rate of a single path differs from $\mu$, for which $\mu$ does the median stop growing, and what happens for $T=10$?`,
    hints: [
      String.raw`Apply Ito's lemma to $f(S)=\ln S$. The second-order term matters because $(dW_t)^2=dt$ at the same order as $dt$.`,
      String.raw`Once you have $\ln S_T\sim N(\ln S_0+(\mu-\sigma^2/2)T,\ \sigma^2T)$, the mean of $S_T$ is a log-normal moment: $E[e^{X}]=e^{m+s^2/2}$ for $X\sim N(m,s^2)$.`
    ],
    solution: [
      String.raw`Ito's lemma: for $f(S)=\ln S$ we have $f'=1/S$ and $f''=-1/S^2$, so $$d\ln S=\frac{dS}{S}-\frac12\frac{(dS)^2}{S^2}.$$ The rule $(dW)^2=dt$ (quadratic variation of Brownian motion) gives $(dS)^2=\sigma^2S^2dt$. Hence $$d\ln S_t=\left(\mu-\tfrac12\sigma^2\right)dt+\sigma\,dW_t.$$`,
      String.raw`Integrating a constant-coefficient SDE is exact: $\ln S_T=\ln S_0+(\mu-\sigma^2/2)T+\sigma W_T$, so $S_T=S_0\exp\{(\mu-\sigma^2/2)T+\sigma\sqrt T\,Z\}$ with $Z\sim N(0,1)$. It is log-normal.`,
      String.raw`Numbers: $\mu-\sigma^2/2=0.10-0.045=0.055$. The mean is $E[S_T]=S_0e^{\mu T}=100e^{0.2}=122.14$, using $E[e^{\sigma\sqrt TZ}]=e^{\sigma^2T/2}$, which exactly cancels the $-\sigma^2T/2$. The median is $S_0e^{0.055\cdot2}=100e^{0.11}=111.63$, because the median of $Z$ is 0.`,
      String.raw`Variance: $E[S_T^2]=S_0^2e^{(2\mu+\sigma^2)T}$, so $\operatorname{Var}(S_T)=S_0^2e^{2\mu T}(e^{\sigma^2T}-1)$. With $e^{\sigma^2T}=e^{0.18}=1.1972$ the standard deviation is $122.14\sqrt{0.1972}=54.24$. The mean exceeds the median by 10%, a sign of right skew.`,
      String.raw`Probabilities: $P(S_T<S_0)=P(\ln(S_T/S_0)<0)=\Phi\!\left(-\dfrac{0.055\cdot2}{0.3\sqrt2}\right)=\Phi(-0.2593)=0.3977$, so you lose money 39.8% of the time even though the expected return is positive. And $S_T>E[S_T]$ requires $\sigma\sqrt TZ>\sigma^2T/2$, so $P=1-\Phi(\sigma\sqrt T/2)=1-\Phi(0.2121)=0.4160$: less than half the time you beat the mean.`,
      String.raw`Volatility drag. A single path compounds, and its long-run log growth rate is $\mu-\sigma^2/2=5.5\%$, not 10%: $\tfrac1T\ln(S_T/S_0)\to\mu-\sigma^2/2$ almost surely. The gap $\sigma^2/2=4.5\%$ is the drag. The expectation $E[S_T]$ still grows at $\mu$, because it is dominated by rare, very large outcomes (a convexity effect: $E[e^X]>e^{E[X]}$ by Jensen).`,
      String.raw`The median stops growing when $\mu=\sigma^2/2=4.5\%$ here. For $\mu<\sigma^2/2$ the typical path decays to zero while the mean still rises if $\mu>0$. For $T=10$: the median multiple is $e^{0.55}=1.733$, the mean multiple is $e^{1}=2.718$, and $P(S_T<S_0)=\Phi(-0.55/0.9487)=28.1\%$.`,
      String.raw`Discrete analogue: a +50% year followed by a -50% year has arithmetic mean return 0 but turns 100 into 75, a log growth of $\ln(0.75)/2=-14.4\%$ per year. The continuous formula predicts a drag of $\sigma^2/2=12.5\%$ with $\sigma=0.5$; the remainder is a higher-order effect of the large jumps.`
    ],
    answer: String.raw`$d\ln S=(\mu-\sigma^2/2)dt+\sigma dW$. For $T=2$: $E[S_T]=122.14$, median $111.63$, sd $54.24$, $P(S_T<S_0)=39.8\%$, $P(S_T>E[S_T])=41.6\%$. The typical growth rate is $\mu-\sigma^2/2=5.5\%$, not 10%; the median is flat when $\mu=\sigma^2/2=4.5\%$. At $T=10$ the mean multiple is $2.718$, the median $1.733$, and the loss probability $28.1\%$.`,
    check: "I simulated 4,000,000 draws of S_T: mean 122.19, median 111.68, sd 54.25, P(S_T<S_0) = 0.3969, P(S_T>mean) = 0.4165, mean of ln(S_T/S_0) = 0.1105 (theory 0.11), and E[1/S_T] = 0.009797 against the exact 0.009802. A 500-step Euler path simulation of 200,000 paths gave a mean of 122.13. The closed forms are 122.14, 111.63, 54.24, 0.3977, 0.4160.",
    followups: [
      {
        question: "Compute $E[S_T^p]$ for general $p$, and use it to find $E[1/S_T]$ for the same parameters. Compare with $1/E[S_T]$.",
        answer: [
          String.raw`Since $S_T^p=S_0^p\exp\{p(\mu-\sigma^2/2)T+p\sigma\sqrt TZ\}$, the moment generating function gives $E[S_T^p]=S_0^p\exp\{p(\mu+(p-1)\sigma^2/2)T\}$. For $p=2$ this reproduces $e^{(2\mu+\sigma^2)T}$.`,
          String.raw`For $p=-1$: $E[1/S_T]=\frac1{S_0}\exp\{(-\mu+\sigma^2)T\}=\frac1{100}e^{-0.02}=0.009802$. But $1/E[S_T]=1/122.14=0.008187$. Jensen's inequality for the convex map $x\mapsto1/x$ gives $E[1/S]>1/E[S]$, a 19.7% gap here.`,
          "This is the reason a forward price in a foreign currency is not the inverse of the forward in the other direction: Siegel's paradox."
        ]
      },
      {
        question: String.raw`A fund has an arithmetic expected return of 0% and a volatility of 50% per year. What happens to a 10-year investment? Does the sign of the median really depend on $\sigma$?`,
        answer: [
          String.raw`With $\mu=0$ the log drift is $-\sigma^2/2=-12.5\%$ per year. The median multiple after 10 years is $e^{-1.25}=0.2865$, i.e. a typical loss of 71%, while $E[S_T]=S_0$ exactly.`,
          String.raw`The probability of finishing below the starting value is $\Phi(\sigma\sqrt T/2)=\Phi(0.7906)=78.5\%$. A martingale can lose money in most scenarios, paid for by rare gigantic wins.`,
          "In practice this means leveraged ETFs and high-volatility strategies have median outcomes far below their expected outcomes. A statement about E[S_T] is not a statement about a typical investor's experience."
        ]
      },
      {
        question: "Under the risk-neutral measure, what replaces mu, and why does the drag not appear in the option price?",
        answer: [
          String.raw`Pricing by replication makes the drift of the stock equal to the risk-free rate $r$, so $E^Q[S_T]=S_0e^{rT}$ and $\ln S_T\sim N(\ln S_0+(r-\sigma^2/2)T,\sigma^2T)$. The physical $\mu$ never enters.`,
          String.raw`The $-\sigma^2/2$ term is still there, but it is exactly what makes the discounted stock a martingale. It reappears in the Black-Scholes formula as the $\pm\sigma^2T/2$ shifts inside $d_1$ and $d_2$.`,
          String.raw`So the volatility drag affects the median and the long-run growth of a holder of the stock, but not the price of a derivative, which depends on $\sigma$ through the variance of $\ln S_T$ only.`
        ]
      }
    ],
    pitfalls: "The standard mistakes are forgetting the Ito correction (writing d ln S = mu dt + sigma dW), mixing up the mean with the median, and applying the Law of Large Numbers to the arithmetic mean instead of the log. Interviewers also test whether you can say which statement is about the expectation and which is about a typical path, and give a quantitative drag. Good candidates quote the identity E[S_T] = S0 e^{mu T} regardless of sigma, and the lognormal moment formula, without re-deriving it."
  },
  "iq:brownian-motion-hitting-reflection": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Stochastic processes · martingales · optional stopping",
    where: "Typical of quant trading and bank quant interviews (Jane Street, Citadel, HRT, Goldman Sachs)",
    question: String.raw`Let $W_t$ be a standard Brownian motion started at 0. (a) Show that $P\left(\max_{t\le T}W_t\ge a\right)=2P(W_T\ge a)$ for $a>0$, and evaluate it for $a=1$, $T=1$. (b) Let $\tau$ be the first time $W$ hits $+b$ or $-a$ with $a,b>0$. Find $P(W_\tau=+b)$ and $E[\tau]$, and evaluate them for $a=1$, $b=2$. (c) The Brownian motion now has drift $\mu=0.5$ and unit volatility. Find the probability of hitting $+2$ before $-1$ and the expected exit time.`,
    hints: [
      String.raw`For (a), let $\tau_a$ be the first hitting time of $a$. After $\tau_a$ the path is a fresh Brownian motion started at $a$, which is equally likely to end above or below $a$.`,
      String.raw`For (b), find two martingales: $W_t$ and $W_t^2-t$. Apply optional stopping at $\tau$, and justify it because the stopped process is bounded.`,
      String.raw`For (c), $W$ is replaced by $X_t=\mu t+W_t$. Find an exponential martingale $e^{-2\mu X_t}$ and use Wald's identity $E[X_\tau]=\mu E[\tau]$.`
    ],
    solution: [
      String.raw`Reflection. Let $\tau_a=\inf\{t:W_t=a\}$. By continuity, $W_T\ge a$ implies $\tau_a\le T$, so $P(W_T\ge a)=P(\tau_a\le T,\ W_T\ge a)$. By the strong Markov property, $W_{\tau_a+s}-a$ is a Brownian motion independent of the past, which is symmetric, so given $\tau_a\le T$ the event $W_T>a$ and its mirror image $W_T<a$ are equally likely, each with probability $\tfrac12$.`,
      String.raw`Therefore $P(W_T\ge a)=\tfrac12P(\tau_a\le T)$, which is $$P\left(\max_{t\le T}W_t\ge a\right)=P(\tau_a\le T)=2P(W_T\ge a)=2\left(1-\Phi(a/\sqrt T)\right).$$ For $a=1$, $T=1$: $2(1-0.8413)=0.3173$. In law, $\max_{t\le T}W_t\overset{d}{=}|W_T|$, so $E[\max W]=\sqrt{2T/\pi}$, which is 0.798 for $T=1$.`,
      String.raw`A refinement: reflecting the path after $\tau_a$ gives, for $b\le a$, $P(\max_{t\le T}W_t\ge a,\ W_T\le b)=P(W_T\ge2a-b)$. For $a=1$, $b=0.5$ this is $1-\Phi(1.5)=0.0668$.`,
      String.raw`Exit problem. $W_t$ is a martingale and the stopped process $W_{t\wedge\tau}$ stays in $[-a,b]$, so optional stopping applies: $0=E[W_\tau]=bp-a(1-p)$, with $p=P(W_\tau=b)$. Hence $$p=\frac{a}{a+b}.$$ For $a=1$, $b=2$: $p=1/3$. Intuition: the barrier closer to the start is more likely to be hit first.`,
      String.raw`Expected time. First $E[\tau]<\infty$: $E[W_{\tau\wedge n}^2]=E[\tau\wedge n]$ for the martingale $W^2-t$, and the left side is at most $\max(a,b)^2$, so $E[\tau]\le\max(a,b)^2$ by monotone convergence. Then $E[\tau]=E[W_\tau^2]=b^2\frac{a}{a+b}+a^2\frac{b}{a+b}=ab$. For $a=1$, $b=2$: $E[\tau]=2$. This also shows that the time to exit an interval of half-width $L$ is $L^2$, the diffusive scaling. Discrete cross-check: a symmetric simple random walk with unit steps leaves $(-a,b)$ after an expected $ab$ steps (gambler's ruin), and Brownian motion is its scaling limit.`,
      String.raw`Drift. Let $X_t=\mu t+W_t$. Then $M_t=e^{-2\mu X_t}$ is a martingale, since $d(e^{-2\mu X})=e^{-2\mu X}(-2\mu\,dW)$ (the drift term $-2\mu^2+2\mu^2$ cancels). Optional stopping gives $p\,e^{-2\mu b}+(1-p)\,e^{2\mu a}=1$, so $$p=\frac{1-e^{2\mu a}}{e^{-2\mu b}-e^{2\mu a}}.$$ With $\mu=0.5$, $a=1$, $b=2$: $p=\dfrac{1-e}{e^{-2}-e}=\dfrac{-1.71828}{-2.58295}=0.6652$.`,
      String.raw`Wald's identity for $X_t-\mu t$ gives $E[X_\tau]=\mu E[\tau]$, with $E[X_\tau]=bp-a(1-p)$. So $E[\tau]=\dfrac{2(0.6652)-1(0.3348)}{0.5}=1.991$. As $\mu\to0$ these formulas recover $p=1/3$ and $E[\tau]=2$.`
    ],
    answer: String.raw`(a) $P(\max_{t\le T}W_t\ge a)=2P(W_T\ge a)=2(1-\Phi(a/\sqrt T))=0.3173$ for $a=T=1$. (b) $P(\text{hit }{+b}\text{ first})=a/(a+b)=1/3$ and $E[\tau]=ab=2$. (c) With drift 0.5: $p=\dfrac{1-e^{2\mu a}}{e^{-2\mu b}-e^{2\mu a}}=0.6652$ and $E[\tau]=1.991$.`,
    check: "The maximum was simulated with 1,000,000 paths on a 200-step grid using exact Brownian bridge maxima between grid points: P(max >= 1) = 0.3175 (exact 0.3173) and P(W_1 >= 1) = 0.1587. For (b) I used a random walk with step 0.02 (40,000 walks): P(hit +2 first) = 0.3319 (exact 0.3333) and E[tau] = 2.0009 (exact 2). With drift 0.5, the biased walk gave p = 0.6641 (exact 0.6652) and E[tau] = 1.989 (exact 1.991). Also E[max] = 0.797 against sqrt(2/pi) = 0.798.",
    followups: [
      {
        question: String.raw`What is the distribution of the hitting time $\tau_a$ of a single barrier $a>0$? What is $E[\tau_a]$, and why is the expected exit time of the interval finite but the one-sided one is not?`,
        answer: [
          String.raw`From reflection, $P(\tau_a\le t)=2(1-\Phi(a/\sqrt t))$, so $\tau_a$ has density $\dfrac{a}{\sqrt{2\pi t^3}}e^{-a^2/(2t)}$. For $a=1$, $P(\tau_1\le4)=2(1-\Phi(0.5))=0.617$.`,
          String.raw`The tail is $P(\tau_a>t)\sim a\sqrt{2/(\pi t)}$, so $\int P(\tau_a>t)\,dt$ diverges: $E[\tau_a]=\infty$. Brownian motion is recurrent and hits every level with probability one, but it can wander to the far side for a very long time before coming back.`,
          "Adding a second barrier at -a caps the excursion, so the exit time has exponential tails and a finite mean of ab. In trading terms, a one-sided stop-loss may take unboundedly long to trigger in expectation, while a two-sided bracket has a finite expected holding period."
        ]
      },
      {
        question: "Using the answer to (a), find the distribution of the drawdown $M_T-W_T$ and the expected maximum of the path over $[0,T]$.",
        answer: [
          String.raw`Levy's theorem: $(M_t-W_t)_{t\ge0}$ has the same law as $(|W_t|)_{t\ge0}$, where $M_t=\max_{s\le t}W_s$. So the current drawdown from the running maximum is distributed like $|W_T|=\sqrt T|Z|$.`,
          String.raw`The expected maximum is $E[M_T]=E|W_T|=\sqrt{2T/\pi}$, which is 0.798 for $T=1$ (simulated 0.797). The expected drawdown at time $T$ is the same number.`,
          "For a trading strategy with Brownian P&L, the typical maximum drawdown therefore grows like the square root of time, in line with the volatility scaling of the P&L itself."
        ]
      },
      {
        question: "Why can't I apply optional stopping to the hitting time of a single barrier at +a to conclude that E[W_tau] = 0?",
        answer: [
          String.raw`Optional stopping needs uniform integrability or a bounded stopping time. The stopped process $W_{t\wedge\tau_a}$ is bounded above by $a$ but not below, and $\tau_a$ is unbounded with $E[\tau_a]=\infty$.`,
          String.raw`Indeed $W_{\tau_a}=a$ with probability 1, so $E[W_{\tau_a}]=a\ne0=W_0$: the identity fails. The process converges to $a$ but $E[W_{t\wedge\tau_a}]=0$ for all $t$, because the paths that have not yet hit $a$ are very negative with tiny probability, so mass escapes to $-\infty$.`,
          "The two-sided problem avoids this because the stopped process is bounded between -a and b, giving a bounded martingale and a valid application of optional stopping."
        ]
      }
    ],
    pitfalls: "Interviewers check the reflection argument (including the strong Markov property and the symmetry step), then the use of two martingales for the exit problem. Common mistakes: writing a/(a+b) for the wrong barrier, forgetting to justify optional stopping, using the factor 2 for the joint law, or claiming E[tau_a] is finite for the one-sided problem. Strong candidates also state the drift extension via the scale function exp(-2 mu x) and cross-check the symmetric limit."
  },
  "iq:kelly-criterion-growth-and-overbetting": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Log-utility · optimal growth · position sizing",
    where: "Typical of quant trading and hedge fund interviews (Jane Street, SIG, Citadel, Two Sigma)",
    question: String.raw`You are offered an even-money bet that wins with probability $p=0.6$, repeated many times, and you may stake any fraction $f$ of your current bankroll each round. (a) Find the fraction $f^*$ that maximizes the long-run growth rate of wealth, and the growth rate per bet. (b) Compare it with half-Kelly: how much growth do you give up, and what do you gain in risk? (c) What happens if you bet $2f^*$? (d) For an asset with excess return $\mu-r$ and volatility $\sigma$ in continuous time, derive the Kelly leverage and evaluate it for $\mu=8\%$, $r=2\%$, $\sigma=20\%$, including at half, double and triple Kelly.`,
    hints: [
      String.raw`After $n$ bets, wealth is $W_n=W_0\prod_i(1+fX_i)$ with $X_i=\pm1$. Take logs and use the law of large numbers: maximizing long-run growth means maximizing $E[\ln(1+fX)]$.`,
      String.raw`Differentiate $g(f)=p\ln(1+f)+q\ln(1-f)$. For the comparison of different $f$, expand to second order: $\ln(1+fX)\approx fX-f^2/2$ because $X^2=1$.`,
      String.raw`For (d), write $d\ln W$ for a wealth process invested in the risky asset with leverage $f$ and the rest in cash, and find the maximum of the resulting quadratic in $f$.`
    ],
    solution: [
      String.raw`Why log. With a fixed fraction, wealth multiplies by $1+f$ on a win and $1-f$ on a loss, so $\frac1n\ln W_n\to g(f)=p\ln(1+f)+q\ln(1-f)$ almost surely. A strategy with a larger $g$ ends up above any strategy with a smaller $g$ with probability tending to one, so $\max_fg(f)$ is the right objective for a repeated bet.`,
      String.raw`Optimize: $g'(f)=\dfrac p{1+f}-\dfrac q{1-f}=0\Rightarrow f^*=p-q=2p-1=0.2$. The function is concave on $(-1,1)$, so this is the global maximum. For a general payout $b$ per unit staked, $f^*=p-q/b$.`,
      String.raw`Growth rate: $g(0.2)=0.6\ln1.2+0.4\ln0.8=0.10939-0.08926=0.02014$ per bet, i.e. wealth compounds at about 2.03% per bet. This equals $\ln2-H(p)$ where $H(0.6)=0.6730$ is the entropy of the coin, which shows that the growth rate is the information advantage over a fair coin.`,
      String.raw`Half-Kelly. At $f=0.1$: $g=0.6\ln1.1+0.4\ln0.9=0.01504$, which is 74.7% of the maximum growth. The standard deviation of the log-growth per bet falls from 0.1986 to 0.0983, i.e. variance is cut by a factor of about 4. This is why practitioners bet fractional Kelly: you give up a quarter of the growth for a quarter of the variance (and protection against a mis-estimated edge).`,
      String.raw`Second-order view. $g(f)\approx(p-q)f-\tfrac12f^2=0.2f-0.5f^2=0.02-0.5(f-0.2)^2$. This parabola is symmetric around $f^*$: half-Kelly retains $1-\tfrac14=75\%$ of the growth, and $2f^*$ gives $0$.`,
      String.raw`Overbetting. At $2f^*=0.4$ the exact value is $g(0.4)=0.6\ln1.4+0.4\ln0.6=-0.00245<0$. The growth turns negative at $f\approx0.389$, so you lose money in the long run despite a 20% edge per bet, with a strategy that has a higher expected wealth: $E[W_{n+1}/W_n]=1+0.2f$ keeps rising with $f$. Expected value is dominated by rare lucky paths; the typical path is ruinous. Betting $f\ge1$ gives zero wealth after the first loss.`,
      String.raw`Continuous time. Invest a fraction $f$ of wealth in an asset with drift $\mu$ and volatility $\sigma$ and the rest at rate $r$. Then $\frac{dW}{W}=(r+f(\mu-r))dt+f\sigma\,dB$ and by Ito's lemma $$d\ln W=\left(r+f(\mu-r)-\tfrac12f^2\sigma^2\right)dt+f\sigma\,dB.$$ Maximize the drift: $f^*=\dfrac{\mu-r}{\sigma^2}$ and $g^*=r+\dfrac{(\mu-r)^2}{2\sigma^2}=r+\tfrac12\text{(Sharpe ratio)}^2$.`,
      String.raw`Numbers: $f^*=0.06/0.04=1.5$ (150% invested, 50% leverage) and $g^*=0.02+0.045=6.5\%$. Half-Kelly ($f=0.75$): $g=5.375\%$. Double Kelly ($f=3$): $g=0.02+3(0.06)-4.5(0.04)=2.0\%=r$, so after holding three times your wealth in the asset you earn only the risk-free rate. Triple Kelly ($f=4.5$): $g=-11.5\%$. The same parabola shape as in the discrete case, with the zero-gain point at $2f^*$.`
    ],
    answer: String.raw`$f^*=2p-1=0.2$ with growth $0.02014$ per bet ($=\ln2-H(0.6)$). Half-Kelly keeps $74.7\%$ of the growth with about one quarter of the variance. Betting $2f^*=0.4$ gives growth $-0.00245$ per bet, negative despite the edge (break-even near $f=0.389$). In continuous time $f^*=(\mu-r)/\sigma^2=1.5$, $g^*=6.5\%$, half-Kelly $5.375\%$, double Kelly $2.0\%$ (equal to $r$), triple Kelly $-11.5\%$.`,
    check: "Exact: g(0.1) = 0.015042, g(0.2) = 0.020136, g(0.4) = -0.002447, break-even f = 0.38939. A simulation of 200,000 paths of 100 bets gave mean log growth per bet of 0.01500, 0.02006 and -0.00261 for f = 0.1, 0.2, 0.4; median final wealth 4.50, 7.49 and 0.78 (exp(100 g) = 4.50, 7.49 and 0.78); P(final wealth < 1) was 6.5%, 18.1% and 53.9%. With 1000 bets at f = 0.4 the median wealth was 0.087 and 56% of paths ended below 1. Continuous case verified algebraically: g(1.5) = 6.5%, g(0.75) = 5.375%, g(3) = 2.0%, g(4.5) = -11.5%.",
    followups: [
      {
        question: "A bet pays 2 units for each unit staked and wins with probability 0.4. What is the Kelly fraction? And if you believe $p=0.6$ in the original even-money game but the true value is $p=0.55$, what happens when you bet the believed $f^*=0.2$?",
        answer: [
          String.raw`General payout $b$: $g(f)=p\ln(1+bf)+q\ln(1-f)$, so $g'(f)=0$ gives $f^*=p-q/b$. For $b=2$ and $p=0.4$: $f^*=0.4-0.6/2=0.1$. This is "edge over odds": expected profit per unit staked is $bp-q=0.2$, divided by $b=2$.`,
          String.raw`Misestimated edge: with the true $p=0.55$ the correct bet is $f^*=0.1$ with growth $0.55\ln1.1+0.45\ln0.9=0.00501$. Betting 0.2 yields $0.55\ln1.2+0.45\ln0.8=-0.00014$: slightly negative, essentially zero growth. You took double the right size, exactly the $2f^*$ case, because an overestimated edge is an overbet.`,
          "This asymmetry is why practitioners shrink estimated edges and use fractional Kelly: the loss from overbetting is far larger than from underbetting by the same amount."
        ]
      },
      {
        question: "In the continuous model with $r=0$, what is the probability that wealth ever falls to half its starting value under full Kelly and under half-Kelly?",
        answer: [
          String.raw`Let $f=c\,f^*$ with $f^*=\mu/\sigma^2$. Log wealth is a Brownian motion with drift $\nu=f\mu-\tfrac12f^2\sigma^2$ and volatility $s=f\sigma$. The probability that it ever falls to $\ln x<0$ is $e^{2\nu\ln x/s^2}=x^{2\nu/s^2}$, and $2\nu/s^2=2/c-1$.`,
          String.raw`So $P(\text{ever}\le x)=x^{2/c-1}$. At full Kelly ($c=1$) this is $x$, so a 50% drawdown happens with probability 50%. At half-Kelly ($c=\tfrac12$) it is $x^3$, so only $0.5^3=12.5\%$.`,
          "A simulation with the true Brownian bridge minimum gave 0.499 and 0.124. Full Kelly is therefore uncomfortable in practice: a 50% drawdown on the way is a coin flip."
        ]
      }
    ],
    pitfalls: "Interviewers test whether you can justify the log objective by the law of large numbers rather than assert it, and whether you derive f* = p - q rather than recall it. A frequent error is to maximize expected wealth, which says to bet everything, or to think growth keeps improving beyond the Kelly bet. Good candidates quote the parabola picture (half-Kelly gives 75% of the growth, double Kelly gives zero) and the continuous formula mu over sigma squared, and they discuss estimation error, drawdowns and why fractional Kelly is used."
  },
  "iq:correlation-bounds-positive-semidefinite": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Linear algebra · positive semidefinite matrices",
    where: "Typical of quant trading and risk-quant interviews (Jane Street, Optiver, Goldman Sachs, JPMorgan)",
    question: String.raw`Three random variables $X$, $Y$, $Z$ have $\operatorname{corr}(X,Y)=0.9$ and $\operatorname{corr}(Y,Z)=0.8$. (a) What are the possible values of $\operatorname{corr}(X,Z)$? Give both a matrix argument and a direct construction. (b) For $n$ random variables with the same pairwise correlation $\rho$, what is the smallest possible $\rho$? (c) Someone hands you a risk model with all three pairwise correlations equal to $-0.6$. Is that valid, and what goes wrong if you use it?`,
    hints: [
      String.raw`A correlation matrix must be symmetric and positive semidefinite (PSD). For a $3\times3$ matrix with unit diagonal, PSD means all principal minors are nonnegative; the only new condition is $\det\ge0$.`,
      String.raw`For a direct argument, write $X=aY+\sqrt{1-a^2}\,U$ and $Z=bY+\sqrt{1-b^2}\,V$ with $U,V$ standardized and uncorrelated with $Y$. The only free parameter is $\operatorname{corr}(U,V)\in[-1,1]$.`
    ],
    solution: [
      String.raw`Matrix condition. The matrix is $R=\begin{pmatrix}1&a&x\\a&1&b\\x&b&1\end{pmatrix}$ with $a=0.9$, $b=0.8$ and unknown $x=\operatorname{corr}(X,Z)$. It is a valid correlation matrix if and only if it is PSD, which holds if and only if all principal minors are nonnegative: the diagonal entries are 1, the $2\times2$ minors are $1-a^2$, $1-b^2$ and $1-x^2$, and $\det R\ge0$.`,
      String.raw`Expand the determinant: $\det R=1-a^2-b^2-x^2+2abx$. The condition $\det R\ge0$ is the quadratic inequality $x^2-2abx+a^2+b^2-1\le0$, whose solution is $$ab-\sqrt{(1-a^2)(1-b^2)}\le x\le ab+\sqrt{(1-a^2)(1-b^2)}.$$`,
      String.raw`Numbers: $ab=0.72$ and $\sqrt{(1-0.81)(1-0.64)}=\sqrt{0.19\cdot0.36}=\sqrt{0.0684}=0.2615$. So $x\in[0.4585,\ 0.9815]$. Even though 0.9 and 0.8 are large, the transitivity is only partial: $X$ and $Z$ can be as weakly correlated as 0.46.`,
      String.raw`Direct construction. Write $X=aY+\sqrt{1-a^2}U$ and $Z=bY+\sqrt{1-b^2}V$ with $Y,U,V$ standardized and $U,V\perp Y$. Then $\operatorname{corr}(X,Y)=a$, $\operatorname{corr}(Z,Y)=b$ and $$\operatorname{corr}(X,Z)=ab+\sqrt{(1-a^2)(1-b^2)}\operatorname{corr}(U,V).$$ Since $\operatorname{corr}(U,V)$ is free in $[-1,1]$, every value in the interval is attained, and the extremes match the determinant roots.`,
      String.raw`Geometric view: standardized variables are unit vectors in $L^2$ and correlations are cosines of angles. The angles are $\arccos0.9=25.84^\circ$ and $\arccos0.8=36.87^\circ$. The angle between $X$ and $Z$ lies between the difference $11.03^\circ$ and the sum $62.71^\circ$ (triangle inequality on the sphere), so the correlation lies between $\cos62.71^\circ=0.4585$ and $\cos11.03^\circ=0.9815$.`,
      String.raw`Equal correlations. The matrix $R=(1-\rho)I+\rho\mathbf{1}\mathbf{1}^\top$ has eigenvalue $1+(n-1)\rho$ on the all-ones vector and $1-\rho$ with multiplicity $n-1$ on its orthogonal complement. PSD requires $1+(n-1)\rho\ge0$, so $$-\frac1{n-1}\le\rho\le1.$$ Directly: $\operatorname{Var}\left(\sum X_i\right)=n+n(n-1)\rho\ge0$ gives the same bound.`,
      "Meaning: you cannot have many variables that are all negatively correlated. For $n=3$ the floor is $-0.5$, for $n=5$ it is $-0.25$, and for $n=50$ it is $-0.0204$. The average pairwise correlation of any $n$ variables is at least $-1/(n-1)$.",
      String.raw`Part (c): with $\rho=-0.6$ and $n=3$ the eigenvalues are $1+2(-0.6)=-0.2$ and $1.6$ (twice). One eigenvalue is negative, so the matrix is not PSD. A portfolio with weights along the corresponding eigenvector $(1,1,1)/\sqrt3$ would have variance equal to $-0.2<0$, an impossible negative variance, and Cholesky decomposition fails. The fix is to project to the nearest correlation matrix (clip negative eigenvalues, rescale to unit diagonal, or use Higham's alternating projections).`
    ],
    answer: String.raw`$\operatorname{corr}(X,Z)\in\left[ab-\sqrt{(1-a^2)(1-b^2)},\ ab+\sqrt{(1-a^2)(1-b^2)}\right]=[0.4585,\ 0.9815]$. For $n$ variables with common correlation, $\rho\ge-1/(n-1)$ (eigenvalue $1+(n-1)\rho\ge0$). A $3\times3$ matrix with all off-diagonal entries $-0.6$ is invalid: its smallest eigenvalue is $-0.2$.`,
    check: "For x = 0.4585 and 0.9815 the determinant and the smallest eigenvalue are zero to 1e-16, and x = 0.40 or 0.99 give negative eigenvalues. A scan of 2,000,000 random values of x with det >= 0 gave a feasible range of [0.45847, 0.98153]. The equal-correlation matrix at rho = -1/(n-1) had smallest eigenvalue 0 for n = 2, 3, 5, 10, 50 and -0.04 when n = 5 and rho was lowered by a further 0.01. The matrix with off-diagonals -0.6 has eigenvalues -0.2, 1.6, 1.6.",
    followups: [
      {
        question: String.raw`If $\operatorname{corr}(X,Y)=\operatorname{corr}(Y,Z)=\rho$, what is the smallest possible $\operatorname{corr}(X,Z)$? Evaluate for $\rho=0.5,0.7,0.9$.`,
        answer: [
          String.raw`Put $a=b=\rho$ in the formula: the lower endpoint is $\rho^2-(1-\rho^2)=2\rho^2-1$.`,
          String.raw`Values: $\rho=0.5$ gives $-0.5$, $\rho=0.7$ gives $-0.02$, $\rho=0.9$ gives $0.62$. So correlation is transitive in the sign sense only when $\rho>1/\sqrt2=0.707$: beyond that, $X$ and $Z$ must be positively correlated.`,
          "In terms of angles: two angles each below 45 degrees add to less than 90 degrees, so the cosine of the angle between X and Z stays positive."
        ]
      },
      {
        question: String.raw`The matrix with entries $\operatorname{corr}(A,B)=0.9$, $\operatorname{corr}(A,C)=-0.9$ and $\operatorname{corr}(B,C)=0.9$ was proposed. Is it valid?`,
        answer: [
          String.raw`The pairwise range test: with $a=0.9$ and $b=0.9$ the allowed range for $\operatorname{corr}(A,C)$ via $B$ is $[2(0.81)-1,\,1]=[0.62,1]$. The proposed $-0.9$ is outside it, so the matrix is not valid; its smallest eigenvalue is $-0.8$.`,
          "Intuitively, A moves with B and B moves with C, so A and C must move together. Mixed signs of large magnitude are contradictory.",
          "In practice such matrices arise when individually estimated pairwise correlations are pasted together from different sample windows (pairwise-complete data), and one must repair them to a valid PSD matrix before simulating."
        ]
      }
    ],
    pitfalls: "Interviewers check that you know a correlation matrix is PSD and can turn that into the determinant inequality, and that you can give the structural construction as a second proof. Mistakes include assuming transitivity (that corr(X,Z) must be near 0.72), applying the determinant test to only one entry at a time, or claiming -1/n instead of -1/(n-1). Strong candidates connect the bound to the variance of a sum, mention nearest-correlation-matrix repair, and note that PSD is a joint constraint, not a pairwise one."
  },
  "iq:bivariate-normal-orthant-and-max": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Gaussian vectors · rotational symmetry · order statistics",
    where: "Typical of quant trading and quant research interviews (Jane Street, HRT, Citadel, Two Sigma)",
    question: String.raw`Let $(X,Y)$ be standard normals with correlation $\rho$. (a) Prove that $P(X>0,Y>0)=\tfrac14+\dfrac{\arcsin\rho}{2\pi}$ and evaluate it for $\rho=0.5$ and $\rho=0.9$. (b) For independent standard normals, show that $E[\max(X,Y)]=1/\sqrt\pi$. (c) Find $E[\max(X,Y)]$ for general $\rho$, and for the non-standard case with means $\mu_1,\mu_2$, standard deviations $\sigma_1,\sigma_2$. (d) What is $E[\max]$ of three independent standard normals?`,
    hints: [
      String.raw`For (a), write $X=U$ and $Y=\rho U+\sqrt{1-\rho^2}V$ with $U,V$ independent standard normal, and use polar coordinates for $(U,V)$. The angle is uniform.`,
      String.raw`For (b) and (c) use $\max(X,Y)=\frac{X+Y}2+\frac{|X-Y|}2$. The difference of normals is again normal, and $E|N(0,s^2)|=s\sqrt{2/\pi}$.`
    ],
    solution: [
      String.raw`Orthant, step 1. Let $\rho=\cos\varphi$ with $\varphi\in(0,\pi)$, so $\sqrt{1-\rho^2}=\sin\varphi$. Write $(U,V)=R(\cos\theta,\sin\theta)$ with $\theta$ uniform on $(-\pi,\pi]$ (rotational symmetry of the standard 2D normal) and independent of $R$. Then $X=R\cos\theta$ and $Y=R(\cos\varphi\cos\theta+\sin\varphi\sin\theta)=R\cos(\theta-\varphi)$.`,
      String.raw`Step 2. $X>0$ iff $\theta\in(-\pi/2,\pi/2)$. $Y>0$ iff $\theta\in(\varphi-\pi/2,\varphi+\pi/2)$. For $\varphi\in(0,\pi)$ the intersection is $(\varphi-\pi/2,\pi/2)$, of length $\pi-\varphi$. Hence $$P(X>0,Y>0)=\frac{\pi-\varphi}{2\pi}=\frac12-\frac{\arccos\rho}{2\pi}=\frac14+\frac{\arcsin\rho}{2\pi},$$ using $\arccos\rho=\pi/2-\arcsin\rho$.`,
      String.raw`Checks: $\rho=0$ gives $1/4$; $\rho=1$ gives $1/2$; $\rho=-1$ gives $0$. For $\rho=0.5$, $\arcsin0.5=\pi/6$ and $P=\tfrac14+\tfrac1{12}=\tfrac13$. For $\rho=0.9$, $P=0.4282$. A direct use: by the symmetry $(X,Y)\to(-X,-Y)$, $P(\max(X,Y)>0)=1-P(X<0,Y<0)=\tfrac34-\dfrac{\arcsin\rho}{2\pi}$, which is $\tfrac23$ at $\rho=0.5$. Higher correlation means the two variables are more often positive together, so the chance that at least one is positive falls from $3/4$ at $\rho=0$.`,
      String.raw`Expected max, independent case. $\max(X,Y)=\frac{X+Y}{2}+\frac{|X-Y|}{2}$. By symmetry the first term has mean 0. The difference $X-Y\sim N(0,2)$ and $E|N(0,s^2)|=s\sqrt{2/\pi}$ with $s=\sqrt2$ gives $E|X-Y|=2/\sqrt\pi$. So $E[\max]=\tfrac12\cdot2/\sqrt\pi=1/\sqrt\pi=0.5642$.`,
      String.raw`General $\rho$ with unit variances and zero means: $X-Y$ has variance $2-2\rho$, so $E|X-Y|=\sqrt{2(1-\rho)}\sqrt{2/\pi}=2\sqrt{(1-\rho)/\pi}$, and $$E[\max(X,Y)]=\sqrt{\frac{1-\rho}{\pi}}.$$ At $\rho=0$ it gives $0.5642$, at $\rho=0.5$ it gives $0.3989$, at $\rho=0.9$ it gives $0.1784$, at $\rho=-0.5$ it gives $0.6910$, and at $\rho=1$ it is 0 (the max of $X$ and itself). The max has more upside the less correlated the pair: this is a diversification benefit of an option on the best of two assets.`,
      String.raw`Non-standard case (Clark's formula). Let $\theta^2=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2$ be the variance of $X-Y$ and $\alpha=(\mu_1-\mu_2)/\theta$. Then $E|X-Y|=\theta\left(2\phi(\alpha)+\alpha(2\Phi(\alpha)-1)\right)$ for the folded normal, and $$E[\max(X,Y)]=\mu_1\Phi(\alpha)+\mu_2\Phi(-\alpha)+\theta\,\phi(\alpha).$$ For $\mu_1=0.1$, $\mu_2=0$, $\sigma_1=2$, $\sigma_2=1$, $\rho=0.3$: $\theta=1.9494$, $\alpha=0.0513$ and $E[\max]=0.8287$.`,
      String.raw`Three variables. Order-statistic density: $E[\max]=\int x\cdot3\Phi(x)^2\phi(x)\,dx$. Use $x\phi(x)=-\phi'(x)$ and integrate by parts (the boundary terms vanish): $E[\max]=-3\int\phi'(x)\Phi(x)^2dx=3\int\phi(x)\cdot2\Phi(x)\phi(x)\,dx=6\int\Phi(x)\phi(x)^2dx$. Because $\phi^2$ is even and $\Phi(x)+\Phi(-x)=1$, $\int\Phi\phi^2=\tfrac12\int\phi^2=\tfrac12\cdot\frac1{2\sqrt\pi}$. So $E[\max_3]=\dfrac{6}{4\sqrt\pi}=\dfrac{3}{2\sqrt\pi}=0.8463$. The same computation for $n=2$ gives $2\int\phi^2=1/\sqrt\pi$, consistent with part (b).`
    ],
    answer: String.raw`(a) $P(X>0,Y>0)=\tfrac14+\dfrac{\arcsin\rho}{2\pi}$: $\tfrac13$ at $\rho=0.5$ and $0.4282$ at $\rho=0.9$. (b) $E[\max]=1/\sqrt\pi=0.5642$. (c) $E[\max(X,Y)]=\sqrt{(1-\rho)/\pi}$ for standard normals; in general $\mu_1\Phi(\alpha)+\mu_2\Phi(-\alpha)+\theta\phi(\alpha)$ with $\theta^2=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2$ and $\alpha=(\mu_1-\mu_2)/\theta$. (d) $3/(2\sqrt\pi)=0.8463$.`,
    check: "I simulated 4,000,000 pairs. For rho = 0.5: P(X>0,Y>0) = 0.33372 (exact 0.33333) and E[max] = 0.39855 (exact 0.39894). For rho = -0.5, 0, 0.9, 0.99 the simulated E[max] was 0.6907, 0.5639, 0.1781, 0.0562 against 0.6910, 0.5642, 0.1784, 0.0564. Clark's formula gave 0.8287 against a simulated 0.8278. The maximum of three independent normals simulated to 0.8466 on 1,000,000 draws (exact 0.8463).",
    followups: [
      {
        question: String.raw`Give the orthant probability for three jointly normal variables with correlations $\rho_{12},\rho_{13},\rho_{23}$, and explain why a similar closed form fails for general thresholds $P(X>c,Y>c)$.`,
        answer: [
          String.raw`For three centered normals, $P(X_1>0,X_2>0,X_3>0)=\tfrac18+\dfrac{\arcsin\rho_{12}+\arcsin\rho_{13}+\arcsin\rho_{23}}{4\pi}$. For $\rho_{12}=0.3$, $\rho_{13}=0.5$, $\rho_{23}=0.2$ this is $0.20694$; a simulation of 4,000,000 draws gave $0.20695$.`,
          "The two-variable formula is special to the threshold 0, where the region is a wedge of the rotationally symmetric density. For a nonzero threshold the region is no longer a wedge from the origin, so there is no elementary closed form; it needs numerical integration of the bivariate normal CDF (Gaussian copula pricing of default correlation).",
          "In four or more dimensions even the zero-threshold orthant probability has no elementary closed form."
        ]
      },
      {
        question: "Link the orthant probability to Kendall's tau and use it to explain why the Pearson correlation of a Gaussian pair determines the rank correlation.",
        answer: [
          String.raw`For a bivariate normal, Kendall's tau is $\tau=\dfrac2\pi\arcsin\rho$, so the orthant formula can be written $P(X>0,Y>0)=\tfrac14+\tfrac{\tau}{4}$. At $\rho=0.5$, $\tau=1/3$ (simulated 0.335).`,
          String.raw`Both are functions of the same angle between the two directions in the plane, so knowing $\rho$ pins down every rank statistic of the pair. Pearson and Kendall values are therefore linked by a deterministic curve if the data are truly Gaussian.`,
          "Practitioners use this to convert an estimated Kendall tau into a robust correlation for elliptical copulas: rho = sin(pi tau / 2)."
        ]
      }
    ],
    pitfalls: "Interviewers want the polar-coordinate or geometric proof, not recall. Common mistakes: using P = 1/4 + rho/4 as a linear guess, forgetting that arcsin rather than arccos gives the quarter offset, and mixing up the sign in the E[max] formula. Strong candidates use max = (X+Y)/2 + |X-Y|/2, state E|N(0,s^2)| = s sqrt(2/pi), and sanity check the limits rho = 1 (max equals X, expectation 0) and rho = -1 (max is |X|, expectation sqrt(2/pi) = 0.798)."
  },
  "iq:regression-two-lines-attenuation": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Regression · errors-in-variables · measurement error",
    where: "Typical of quant research, data science and ML interviews (Two Sigma, Citadel, Google, Meta)",
    question: String.raw`Let $X$ and $Y$ have standard deviations $\sigma_x=2$ and $\sigma_y=3$ and correlation $\rho=0.6$. (a) Find the slope of the regression of $Y$ on $X$ and of $X$ on $Y$, and show that their product is $\rho^2$. (b) A father is 2 standard deviations above the mean height: what do you predict for his son, and why is this "regression to the mean" not a causal effect? (c) The true model is $Y=2\eta+\varepsilon$ with $\operatorname{Var}(\eta)=4$ and $\operatorname{Var}(\varepsilon)=2.25$, but you only observe $X=\eta+\nu$ with $\operatorname{Var}(\nu)=1$. What slope does OLS of $Y$ on $X$ estimate, and what does regressing $X$ on $Y$ and inverting give? How can you correct the estimate?`,
    hints: [
      String.raw`Both slopes share the same numerator $\operatorname{Cov}(X,Y)=\rho\sigma_x\sigma_y$; only the denominators $\sigma_x^2$ and $\sigma_y^2$ differ.`,
      String.raw`For (c), compute $\operatorname{Cov}(X,Y)$ and $\operatorname{Var}(X)$ with the noisy $X=\eta+\nu$. The ratio $\operatorname{Var}(\eta)/\operatorname{Var}(X)$ is called the reliability.`
    ],
    solution: [
      String.raw`The slope of $Y$ on $X$ is $\beta_{Y|X}=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}=\rho\dfrac{\sigma_y}{\sigma_x}=0.6\cdot\dfrac32=0.9$. The slope of $X$ on $Y$ is $\beta_{X|Y}=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(Y)}=\rho\dfrac{\sigma_x}{\sigma_y}=0.6\cdot\dfrac23=0.4$.`,
      String.raw`Their product is $\rho^2=0.36$. Both lines pass through the point of means. In standardized units both slopes equal $\rho$, so the two lines have slopes $\rho$ and $1/\rho$ in the $(x,y)$ plane. They coincide only when $|\rho|=1$. Note that $\beta_{Y|X}\neq1/\beta_{X|Y}$ in general ($0.9$ versus $2.5$): the best prediction of $Y$ from $X$ is not the inverse of the best prediction of $X$ from $Y$, because each minimizes squared error in a different direction.`,
      String.raw`Regression to the mean. In standardized units, $E[Y^*\mid X^*=x]=\rho x$. A father at $+2$ standard deviations has a predicted son at $+1.2$ standard deviations, with residual standard deviation $\sqrt{1-\rho^2}=0.8$. Here $X$ is a noisy proxy: a very high value of $X$ is partly a high underlying component and partly luck, and the luck does not repeat.`,
      String.raw`Not causal: the relation is symmetric. Conditioning on a son at $+2$ gives fathers at $+1.2$ on average, so the "regression" goes backwards in time too. It is a property of selecting on an extreme value of an imperfectly correlated variable, and it appears for any pair, with no mechanism needed. In finance, the best performers of a year tend to be closer to average the next year, even if skill is real, so the next-year expectation is $\rho$ times this year's z-score.`,
      String.raw`Attenuation. With $Y=\beta\eta+\varepsilon$, $\beta=2$, and $X=\eta+\nu$ (noise independent of everything else), $\operatorname{Cov}(X,Y)=\beta\operatorname{Var}(\eta)=8$ and $\operatorname{Var}(X)=4+1=5$. So OLS estimates $$\hat\beta\to\beta\frac{\operatorname{Var}(\eta)}{\operatorname{Var}(\eta)+\operatorname{Var}(\nu)}=2\cdot\frac45=1.6.$$ The factor $\lambda=0.8$ is the reliability of $X$. The slope is biased toward zero by 20%, no matter how large the sample.`,
      "Noise in $Y$ is harmless: extra noise there only enlarges the residual variance, leaving the slope unbiased (it lowers $R^2$ and raises standard errors). The asymmetry is the whole point: noise in the regressor attenuates, noise in the response does not.",
      String.raw`Reverse regression. Regress $X$ on $Y$ and invert the slope: $\dfrac{\operatorname{Var}(Y)}{\operatorname{Cov}(X,Y)}=\dfrac{\beta^2\operatorname{Var}(\eta)+\operatorname{Var}(\varepsilon)}{\beta\operatorname{Var}(\eta)}=\dfrac{16+2.25}{8}=2.281$. This overshoots the truth: it is biased up by the residual noise in $Y$. So the true slope is bracketed: $1.6\le\beta\le2.281$. Both regressions are wrong, in opposite directions, and the interval is the range of honest answers.`,
      String.raw`Corrections. (i) If the reliability is known (for example from repeated measurements of $X$), divide the OLS slope by $\lambda$: $1.6/0.8=2.0$. (ii) With a known ratio $\delta=\operatorname{Var}(\varepsilon)/\operatorname{Var}(\nu)=2.25$, use the Deming (orthogonal-type) estimator $$\hat\beta=\frac{s_{yy}-\delta s_{xx}+\sqrt{(s_{yy}-\delta s_{xx})^2+4\delta s_{xy}^2}}{2s_{xy}}.$$ (iii) An instrument $Z$ correlated with $\eta$ but not with $\nu$ or $\varepsilon$ gives $\operatorname{Cov}(Z,Y)/\operatorname{Cov}(Z,X)$, which is consistent. The observed correlation is also attenuated: $\rho_{obs}=\rho_{true}\sqrt\lambda$, here $0.9363\cdot\sqrt{0.8}=0.8376$.`
    ],
    answer: String.raw`(a) $\beta_{Y|X}=\rho\sigma_y/\sigma_x=0.9$ and $\beta_{X|Y}=\rho\sigma_x/\sigma_y=0.4$, with product $\rho^2=0.36$. (b) A father at $+2$ standard deviations has a predicted son at $+1.2$ (residual standard deviation 0.8); the effect is statistical selection, not causal. (c) OLS estimates $\beta\lambda=2\cdot\frac45=1.6$; the inverted reverse regression gives $2.281$; the truth $2$ lies between, and dividing by the reliability or using Deming or an instrument corrects it.`,
    check: "I simulated 2,000,000 pairs: slopes 0.8995 and 0.3999, product 0.3597 (theory 0.36). For the errors-in-variables model (2,000,000 draws) the OLS slope was 1.6007 (theory 1.6), the corrected slope 2.0009, the inverted reverse slope 2.2817 (theory 2.281), the Deming slope 2.0007, the slope with extra noise only in Y 2.0007, and the observed correlation 0.8376 against 0.9363 x sqrt(0.8) = 0.8376.",
    followups: [
      {
        question: "A trading signal has an information coefficient (correlation with next-day return) of 0.05. Today's signal is 2 standard deviations above its mean, and daily return volatility is 2%. What return do you forecast, and how does measurement noise in the signal change this?",
        answer: [
          String.raw`The forecast is $E[r\mid z]=\rho\,z\,\sigma_r=0.05\cdot2\cdot2\%=0.2\%$ per day. That is the regression slope times the signal, a small multiple of volatility even at a 2 sigma signal. It is the quantity that drives position sizing.`,
          String.raw`If the signal you observe is a noisy version of the real predictor with reliability $\lambda$, the correlation you measure is already attenuated, $\rho_{obs}=\rho_{true}\sqrt\lambda$, and the slope in the regression of return on the observed signal is the attenuated one. Using the attenuated slope with the noisy signal is correct for forecasting; using it as an estimate of the true signal's effect understates it.`,
          "In-sample, the opposite occurs when many signals are tried and the best one selected: the selected correlation is biased upward (winner's curse), which is the same regression-to-the-mean mechanism seen from the other side."
        ]
      },
      {
        question: "Explain why the regression of Y on X is preferred for prediction while the Deming or orthogonal regression is preferred when the goal is to recover a physical relationship between two noisy measurements.",
        answer: [
          String.raw`Prediction of $Y$ given an observed $X$ requires $E[Y\mid X]$, and OLS estimates that regardless of the noise in $X$: the attenuated slope is exactly the right one for predicting from the noisy $X$.`,
          String.raw`Recovering the structural slope $\beta$ between the unobserved $\eta$ and the response needs a correction, because the observed $X$ contains noise. Deming regression minimizes distance weighted by the known ratio $\delta$ of error variances, and gives $2.0007$ in our simulation, against $1.6007$ for OLS.`,
          "The unifying principle is to decide whether you want a conditional expectation (prediction) or a causal or structural parameter. Interview answers that use the same method for both are marked down."
        ]
      }
    ],
    pitfalls: "Interviewers check that you can derive both slopes from covariance and variance, state the ρ² identity, and explain regression to the mean without a causal story. Frequent errors: claiming the inverse of one line is the other, saying the effect is caused by something like genetic pull toward the average, and forgetting that attenuation depends on noise in the regressor, not the response. Strong candidates give the reliability formula, the bracketing from the two regressions, and name instruments, Deming regression and repeated measurements as fixes."
  },
  "iq:backtest-multiple-testing-deflated-sharpe": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Multiple testing · extreme values · false discovery rate",
    where: "Typical of quant research interviews (Two Sigma, Citadel, Jane Street, DE Shaw, AQR)",
    question: String.raw`A researcher tries $N=1000$ strategy variants on 5 years of daily data. Suppose none has any true edge, and the annualized Sharpe estimate of each is approximately normal with standard deviation $1/\sqrt{5}\approx0.447$ (independent variants). (a) If each is tested at the 5% two-sided level, what is the probability of at least one false positive, and how many do you expect? (b) What is the expected value of the best annualized Sharpe among the 1000 under the null? Compare $\sqrt{2\ln N}$ with sharper approximations. (c) The best strategy shows an annualized Sharpe of 1.5. Compute its naive p-value and a multiplicity-adjusted p-value, and say whether it is significant. (d) Compare Bonferroni, Holm and Benjamini-Hochberg (FDR 5%) on the ten p-values 0.001, 0.008, 0.012, 0.030, 0.041, 0.20, 0.35, 0.5, 0.7, 0.9. (e) Define a deflated Sharpe ratio and apply it.`,
    hints: [
      String.raw`The probability that all 1000 tests avoid a false positive is $(0.95)^{1000}$. For the maximum of $N$ standard normals, use the tail $P(Z>t)\approx\phi(t)/t$ and set $N\,P(Z>t)\approx1$.`,
      String.raw`Bonferroni rejects when $p_i\le\alpha/m$. Benjamini-Hochberg sorts the p-values and rejects all $p_{(i)}$ with $i\le k$, where $k$ is the largest index with $p_{(k)}\le k\alpha/m$.`,
      "To deflate, replace the null \"Sharpe equals 0\" by \"Sharpe equals the expected maximum from $N$ trials\", and test against that."
    ],
    solution: [
      String.raw`(a) The family-wise error rate (FWER) is $1-(1-0.05)^{1000}=1-5\times10^{-23}\approx1$: you are certain to find "significant" strategies. The expected number of false positives is $1000\times0.05=50$.`,
      String.raw`(b) Let $Z_i$ be the standardized Sharpes, independent $N(0,1)$. Upper bound via the moment generating function: $e^{\lambda E[\max Z]}\le E[e^{\lambda\max Z}]\le Ne^{\lambda^2/2}$, so $E[\max Z]\le\frac{\ln N}{\lambda}+\frac\lambda2$, minimized at $\lambda=\sqrt{2\ln N}$, giving $E[\max Z]\le\sqrt{2\ln N}=3.717$ for $N=1000$. It is a valid bound but converges slowly from above.`,
      String.raw`Sharper: the quantile approximation $\Phi^{-1}(1-1/N)=3.090$ understates, while the Euler-Mascheroni blend $(1-\gamma)\Phi^{-1}(1-\tfrac1N)+\gamma\Phi^{-1}(1-\tfrac1{Ne})$ with $\gamma=0.5772$ gives $3.255$. Numerical integration of $N\int x\phi(x)\Phi(x)^{N-1}dx$ gives the exact value $3.2414$. So the expected best annualized Sharpe under the null is $0.447\times3.2414=1.45$, not 0, and the cruder bound would say 1.66.`,
      String.raw`(c) The best Sharpe of 1.5 corresponds to $z=1.5/0.447=3.354$. The naive one-sided p-value is $1-\Phi(3.354)=3.98\times10^{-4}$ (about 1 in 2500), seemingly overwhelming. Adjusting for 1000 trials, the probability that at least one null strategy reaches this level is $1-(1-3.98\times10^{-4})^{1000}=0.328$ (Sidak), and Bonferroni gives the slightly conservative $\min(1,1000\times3.98\times10^{-4})=0.398$. Neither is below 5%, so the result is not significant: it is just 0.05 above what luck is expected to deliver (1.45).`,
      String.raw`How good would the winner have to be? Significance at 5% after Bonferroni needs $z\ge\Phi^{-1}(1-0.05/1000)=3.891$, i.e. an annualized Sharpe of $3.891\times0.447=1.74$ with 5 years of data. With $N=10$ trials it is 1.15, with $N=100$ it is 1.47 and with $N=10^4$ it is 1.98: the hurdle grows only like $\sqrt{\ln N}$, but the sample size needed to reach any fixed significance bar grows with $\ln N$.`,
      String.raw`(d) With $m=10$, Bonferroni uses the threshold $0.05/10=0.005$ and rejects only $0.001$: one discovery. Holm tests $p_{(1)}\le0.005$ (yes), $p_{(2)}=0.008\le0.05/9=0.0056$ (no) and stops: also one. Benjamini-Hochberg compares $p_{(k)}$ with $0.005k$: $0.001\le0.005$, $0.008\le0.010$, $0.012\le0.015$ all pass, but $0.030>0.020$ and $0.041>0.025$ fail, so $k=3$: three discoveries.`,
      String.raw`The difference is the error rate controlled. Bonferroni and Holm control the FWER (probability of any false discovery) at 5%, which is conservative. BH controls the false discovery rate $E[\text{false}/\text{discoveries}]\le q$ (under independence or positive dependence), which allows more discoveries when many effects are real. A simulation with $m=1000$ tests, 100 true effects of size 3 standard errors, gave BH a false discovery proportion of 4.5% and power 49.6%, against Bonferroni power of 14.7%.`,
      String.raw`(e) Deflated Sharpe. Replace the null benchmark 0 by $SR_0=\sigma_{SR}\,E[\max Z]=0.447\times3.255=1.456$ and compute $$DSR=\Phi\!\left(\frac{SR-SR_0}{\sigma_{SR}}\right)=\Phi\!\left(\frac{1.5-1.456}{0.447}\right)=\Phi(0.099)=0.54,$$ well below the 0.95 needed for confidence. The deflated Sharpe, $SR-SR_0=0.04$, is essentially zero. In the full Bailey and Lopez de Prado version $\sigma_{SR}$ also accounts for skewness, kurtosis and autocorrelation.`,
      String.raw`Correlated trials. If the variants are strongly correlated, the effective number of independent tests is smaller. In a one-factor model with common correlation $\rho=0.5$ the maximum is $\sqrt\rho F+\sqrt{1-\rho}\max_ie_i$, with expectation about $\sqrt{0.5}\times3.2414=2.29$ standard errors, i.e. an annualized Sharpe of 1.03 instead of 1.45. But the honest count is of all configurations tried, including the ones abandoned.`
    ],
    answer: String.raw`(a) The FWER is $1-0.95^{1000}\approx1$ with 50 expected false positives. (b) $E[\max]\approx3.24$ standard errors (bound $\sqrt{2\ln N}=3.72$), i.e. a best annualized Sharpe of about 1.45 under the null. (c) The best Sharpe 1.5 has a naive $p=4\times10^{-4}$ but an adjusted $p=0.33$ (Sidak) or 0.40 (Bonferroni): not significant; an annualized Sharpe of 1.74 would be needed. (d) Bonferroni: 1 discovery, Holm: 1, BH: 3. (e) $DSR=\Phi(0.099)=0.54$.`,
    check: "I simulated 1000 null strategies x 1260 daily returns, 1000 repetitions. The mean best annualized Sharpe was 1.453 (sd 0.158), against 1.450 from exact integration. P(best >= 1.5) was 0.324 (theory 0.328), at least one strategy was significant at 5% in 100% of repetitions, and the average number of false positives was 50.3 (expected 50). The BH simulation (2000 repetitions, m = 1000, 100 true effects of size 3) gave FDR 4.45% and power 49.6%; Bonferroni power was 14.7%. The BH and Holm counts on the ten p-values were checked by direct enumeration.",
    followups: [
      {
        question: "Prove that the Holm procedure controls the FWER and explain why it is uniformly at least as powerful as Bonferroni.",
        answer: [
          String.raw`Holm sorts the p-values, compares $p_{(i)}$ with $\alpha/(m-i+1)$ for $i=1,2,\dots$ and stops at the first failure. Let $m_0$ be the number of true nulls. A false rejection requires the smallest true-null p-value $p_*$ to be $\le\alpha/m_0$: at the time the first true null is tested, at most $m-m_0$ hypotheses have been tested before it, so its threshold is at least $\alpha/m_0$.`,
          String.raw`By the union bound, $P(p_*\le\alpha/m_0)\le m_0\cdot\alpha/m_0=\alpha$. Hence the FWER is at most $\alpha$ with no independence assumption.`,
          "Holm's thresholds alpha/m, alpha/(m-1), ... are all at least as large as Bonferroni's alpha/m, so any rejection by Bonferroni is also a Holm rejection. Holm is free power, which is why it should replace Bonferroni."
        ]
      },
      {
        question: "You are told that the researcher tried 20 variants of the signal at the beginning but also fine-tuned a threshold on a grid of 50 values for each. How many trials do you deflate by, and what else can you do instead?",
        answer: [
          String.raw`The multiplicity is the number of distinct configurations evaluated, here up to $20\times50=1000$, not 20. If the grid values are highly correlated, the effective number is smaller, and one can estimate it from the correlation matrix of the backtests (for example from the number of eigenvalues needed for 90% of variance), but being generous is safer.`,
          "Better remedies than deflation: hold out untouched data (a final out-of-sample test with a single pre-registered strategy), use walk-forward evaluation, penalize complexity, or use a model-based prior that shrinks the best performer towards zero.",
          "Report the full trial log with the result. A Sharpe of 1.5 from one pre-specified idea is a very different statement from a Sharpe of 1.5 selected from 1000."
        ]
      }
    ],
    pitfalls: "Interviewers test whether you grasp that a maximum over many trials is biased upward even when each trial is unbiased, and whether you can quantify it: roughly sigma times the square root of 2 ln N, with the exact value slightly lower. Typical mistakes are quoting the naive p-value, applying Bonferroni when FDR is the right target, or counting only the strategies that were reported. Strong candidates distinguish FWER from FDR, correct for correlation between trials, and recommend a true holdout."
  },
  "iq:sharpe-ratio-standard-error-autocorrelation": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Statistical inference · time series · delta method",
    where: "Typical of quant research and risk interviews (Two Sigma, Citadel, AQR, Goldman Sachs)",
    question: String.raw`A strategy shows an annualized Sharpe ratio of 1.0 over 3 years of daily data (252 days per year). (a) Convert to a daily Sharpe, and derive the standard error of the estimated Sharpe for i.i.d. normal returns; give a 95% confidence interval. (b) How many years are needed to be 95% sure the Sharpe is above 0 if it is really 1, and if it is really 0.5? (c) Returns are AR(1) with autocorrelation $\phi$. Show that the effective sample size is $n(1-\phi)/(1+\phi)$ and say what happens to the standard error. (d) Monthly returns have $\phi=0.3$. What is wrong with annualizing a monthly Sharpe by $\sqrt{12}$, and by how much? (e) How does negative skewness change the standard error?`,
    hints: [
      String.raw`The Sharpe estimate is $\hat\mu/\hat\sigma$. Use the delta method with $\operatorname{Var}(\hat\mu)=\sigma^2/n$, $\operatorname{Var}(\hat\sigma^2)=2\sigma^4/n$ and zero covariance for normal data.`,
      String.raw`For (c), $\operatorname{Var}(\bar x)=\frac{\sigma^2}{n}\left(1+2\sum_{j\ge1}\phi^j\right)$ for large $n$.`
    ],
    solution: [
      String.raw`Annualization. If daily returns are i.i.d., the mean scales by $k=252$ and the standard deviation by $\sqrt k$, so $SR_{ann}=\sqrt{k}\,SR_{daily}$. For $SR_{ann}=1$: $SR_{daily}=1/\sqrt{252}=0.0630$.`,
      String.raw`Standard error. $SR=\mu/\sigma$ has gradient $(1/\sigma,\ -\mu/(2\sigma^3))$ with respect to $(\mu,\sigma^2)$. With $\operatorname{Var}(\hat\mu)=\sigma^2/n$ and $\operatorname{Var}(\hat\sigma^2)=2\sigma^4/n$ and no covariance for normal data, $$\operatorname{Var}(\widehat{SR})\approx\frac1n+\frac{\mu^2}{4\sigma^6}\cdot\frac{2\sigma^4}{n}=\frac{1+SR^2/2}{n}.$$ This is per-period; the first term (estimating the mean) dominates because daily $SR^2/2$ is tiny.`,
      String.raw`Annualized: multiply the per-period variance by $k$: $\operatorname{Var}(\widehat{SR}_{ann})=\dfrac{1+SR_{ann}^2/(2k)}{Y}$ with $Y=n/k$ years. For $SR_{ann}=1$, $Y=3$, $k=252$: $\sqrt{(1+1/504)/3}=0.578$. A 95% interval is $1.0\pm1.96\times0.578=[-0.13,\ 2.13]$: three years of backtest cannot even distinguish a Sharpe of 1 from 0.`,
      String.raw`Years needed. A one-sided 95% test needs $SR\sqrt Y\ge1.645$ and a two-sided 95% needs $SR\sqrt Y\ge1.96$, so $Y\ge(1.96/SR)^2$: 3.84 years if $SR=1$ and 15.4 years if $SR=0.5$ (roughly 4 and 16 using $t=2$). Sample size grows like $1/SR^2$, which is why low-Sharpe strategies can never be validated from their own history.`,
      String.raw`Autocorrelation. For an AR(1) process $x_t=\phi x_{t-1}+\epsilon_t$, the autocorrelations are $\phi^j$, so $\operatorname{Var}(\bar x)\approx\frac{\sigma^2}{n}\left(1+2\sum_{j\ge1}\phi^j\right)=\frac{\sigma^2}{n}\cdot\frac{1+\phi}{1-\phi}$. This equals the variance of an i.i.d. mean of $n_{eff}=n\frac{1-\phi}{1+\phi}$ observations. With $\phi=0.5$, $n_{eff}=n/3$.`,
      String.raw`Consequently the standard error of the Sharpe inflates by $\sqrt{(1+\phi)/(1-\phi)}$: a factor of 1.22 for $\phi=0.2$ and 1.73 for $\phi=0.5$. Positive autocorrelation (momentum, smoothed marks) makes returns look more stable than they are, and negative autocorrelation (mean reversion) does the opposite.`,
      String.raw`Annualizing with autocorrelation. For $k$ periods per year, Lo's result is $SR_{ann}=\eta(k)\,SR_{period}$ with $\eta(k)=\dfrac{k}{\sqrt{k+2\sum_{j=1}^{k-1}(k-j)\rho_j}}$, where $\rho_j=\phi^j$. For monthly data ($k=12$) with $\phi=0.3$: $\eta(12)=2.615$, not $\sqrt{12}=3.464$. The naive annualization is too large by a factor $3.464/2.615=1.325$. In the limit of long horizons the overstatement tends to $\sqrt{(1+\phi)/(1-\phi)}=1.363$.`,
      String.raw`This is the standard trick behind flattering Sharpe ratios of illiquid funds: smoothed marks create positive $\phi$ and the naive $\sqrt{12}$ factor inflates the Sharpe.`,
      String.raw`(e) Non-normality. Mertens' formula: $\operatorname{Var}(\widehat{SR})\approx\dfrac{1-\gamma_3SR+\frac{\gamma_4-1}4SR^2}{n}$, where $\gamma_3$ is skewness and $\gamma_4$ is raw kurtosis (3 for the normal distribution, which recovers $1+SR^2/2$). Negative skewness ($\gamma_3<0$) and fat tails both increase the standard error: strategies that sell tail risk have less reliable Sharpe estimates than the i.i.d. normal formula suggests.`
    ],
    answer: String.raw`Daily Sharpe $=0.0630$; $SE(\widehat{SR}_{ann})\approx\sqrt{(1+SR^2/2)/n}$ per period, i.e. $0.578$ for $SR=1$ over 3 years, so the 95% CI is $[-0.13,2.13]$. Years needed: $(1.96/SR)^2=3.84$ for $SR=1$ and 15.4 for $SR=0.5$. AR(1): $n_{eff}=n(1-\phi)/(1+\phi)$, so the SE grows by $\sqrt{(1+\phi)/(1-\phi)}$. Monthly $\phi=0.3$: the correct annual factor is $2.615$, not $\sqrt{12}=3.464$, an overstatement of 32.5%. Negative skew and fat tails raise the SE further.`,
    check: "I simulated 20,000 backtests of 756 daily returns with true annualized Sharpe 1: the mean estimate was 1.003 and the standard deviation 0.583 (theory 0.578). For AR(1) with phi = 0.5 and n = 500 (20,000 runs) n x Var(mean) = 2.98 against (1+phi)/(1-phi) = 3 (finite-sample theory 2.99). A 1.2-million-month AR(1) path with phi = 0.3 gave a monthly Sharpe of 0.0996 and the naive annualized value 0.345, versus the true Sharpe of non-overlapping 12-month sums 0.260 and Lo's value 0.2605. For a negatively skewed distribution (gamma, skew -1.414, SR 0.3, n = 500, 100,000 runs) the simulated SE was 0.0556, Mertens' formula gave 0.0554 and the normal formula 0.0457.",
    followups: [
      {
        question: String.raw`The confidence interval is symmetric around the estimate, but the strategy's true Sharpe is non-negative by construction here. How would you test $H_0:SR\le0$ and what is the minimum observed Sharpe that rejects at 5% after 5 years?`,
        answer: [
          String.raw`The test statistic is $t=\widehat{SR}_{ann}\sqrt Y$ (for small Sharpe, $\operatorname{se}\approx1/\sqrt Y$). Rejection at the one-sided 5% level needs $t\ge1.645$, so after $Y=5$ years the observed annualized Sharpe must exceed $1.645/\sqrt5=0.736$.`,
          String.raw`For a two-sided test or for a "Sharpe above 0.5" claim, the bar changes: $\widehat{SR}\ge0.5+1.645\times0.447\cdot\sqrt{1+\widehat{SR}^2/(2k)}$, about $1.24$.`,
          "Remember that this is the single-test hurdle. If the strategy was chosen from many variants, the hurdle from the multiple-testing analysis applies instead, and with autocorrelation you must inflate the standard error by sqrt((1+phi)/(1-phi))."
        ]
      },
      {
        question: "Two strategies each have Sharpe 1, correlation 0.5 and equal volatility. What is the Sharpe of an equal-weight combination, and what does this say about diversification?",
        answer: [
          String.raw`The combined mean is $\mu$ and the combined variance is $\tfrac14(2\sigma^2+2\rho\sigma^2)=\tfrac{\sigma^2}{2}(1+\rho)$ for the equal-weight portfolio, so $SR_p=\dfrac{\mu}{\sigma\sqrt{(1+\rho)/2}}=SR\sqrt{\dfrac2{1+\rho}}$.`,
          String.raw`With $\rho=0.5$: $SR_p=\sqrt{4/3}=1.155$; with $\rho=0$: $1.414$; with $\rho=1$: 1. For $n$ equal strategies with pairwise correlation $\rho$ the limit is $SR\sqrt{1/\rho}$.`,
          "This is the quantitative reason that a few uncorrelated modest-Sharpe strategies beat one high-Sharpe strategy, and that correlation is the key variable in portfolio-level Sharpe, not the number of strategies."
        ]
      }
    ],
    pitfalls: "Interviewers expect the delta-method derivation of the standard error, the correct annualization factor, and the realization that a few years of data give a very wide confidence interval. Typical mistakes: mixing per-period and annual units (for example using 1/sqrt(n) with n in days against an annualized Sharpe), and forgetting the autocorrelation adjustment. Strong candidates quote the (1+SR^2/2)/n formula, n(1-phi)/(1+phi), and Lo's annualization, and mention skew and kurtosis."
  },
  "iq:ab-test-sample-size-peeking-cuped": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Hypothesis testing · power · variance reduction",
    where: "Typical of big tech data science interviews (Google, Meta, Amazon, Microsoft) and AI lab experiment roles",
    question: String.raw`You run an A/B test on a page whose baseline conversion rate is 10%. You want to detect an absolute lift of 1 percentage point (10% to 11%) with a two-sided test at $\alpha=0.05$ and power 0.8, with equal-size arms. (a) Compute the required sample size per arm, showing the formula. (b) Your colleague checks the result after every fifth of the data and stops the first time $p<0.05$. Roughly what is the actual false positive rate under the null? How can you fix it? (c) You have a pre-experiment covariate with correlation $\rho=0.7$ to the outcome. Explain CUPED and quantify how much it shrinks the variance and the required sample size. (d) How does the sample size change if you want to detect +0.5 percentage points?`,
    hints: [
      String.raw`Use the normal approximation to the difference of two proportions: $\hat p_2-\hat p_1$ has variance $\frac{p_1q_1+p_2q_2}{n}$. Power 0.8 means the true effect sits $z_{\alpha/2}+z_\beta$ standard errors from zero.`,
      String.raw`CUPED adjusts $Y$ by $\theta(X-\bar X)$ using the pre-experiment covariate $X$, with $\theta=\operatorname{Cov}(X,Y)/\operatorname{Var}(X)$. Compute the variance of the adjusted metric.`
    ],
    solution: [
      String.raw`Setup. Per arm the estimator $\hat p_2-\hat p_1$ has variance $\dfrac{p_1(1-p_1)+p_2(1-p_2)}{n}$ with $p_1=0.10$ and $p_2=0.11$. For a two-sided test with size $\alpha$ and power $1-\beta$ we need the effect $\delta=p_2-p_1$ to equal $(z_{\alpha/2}+z_\beta)\operatorname{SE}$.`,
      String.raw`Formula: $$n=\frac{(z_{\alpha/2}+z_\beta)^2\,[p_1(1-p_1)+p_2(1-p_2)]}{\delta^2}.$$ Here $z_{0.975}=1.95996$, $z_{0.8}=0.84162$, so $(z_{\alpha/2}+z_\beta)^2=2.80158^2=7.8489$. And $p_1q_1+p_2q_2=0.09+0.0979=0.1879$.`,
      String.raw`Therefore $n=7.8489\times0.1879/0.0001=14{,}748.05$, so 14,749 per arm, about 29,500 users in total. A refinement uses the pooled variance $2\bar p\bar q$ with $\bar p=0.105$ under the null: $n=\left(z_{\alpha/2}\sqrt{2\bar p\bar q}+z_\beta\sqrt{p_1q_1+p_2q_2}\right)^2/\delta^2=14{,}750.8$, so 14,751. The difference is negligible; both are the standard answer.`,
      String.raw`Peeking. Look after $1/5,2/5,\dots,5/5$ of the data. Under the null the z-statistics $Z_j$ at the looks are correlated, with $\operatorname{corr}(Z_i,Z_j)=\sqrt{i/j}$ for $i<j$ (they are normalized partial sums). The probability that any of the five exceeds $1.96$ in absolute value is far above 0.05. By simulation it is 14.2% for 5 looks, 8.3% for 2, 19.3% for 10, 24.8% for 20 and 37.3% for 100. Peeking is a multiple-testing problem in which the tests are positively correlated, so the inflation is less than the independent value $1-0.95^5=22.6\%$.`,
      "Fixes: fix the horizon and look once; or use a group-sequential design with spending function (O'Brien-Fleming: very strict early, nearly 1.96 at the end), or a constant Pocock boundary: for 5 looks the critical value is $2.415$ (nominal $p=0.0157$ at each look); or always-valid sequential tests (mixture SPRT, confidence sequences) that are valid at any stopping time at the cost of a wider interval.",
      String.raw`CUPED. Let $X$ be a pre-experiment covariate (for example the same metric before the test) with $\operatorname{Corr}(X,Y)=\rho$. Define $Y^{adj}=Y-\theta(X-\bar X)$ with $\theta=\operatorname{Cov}(X,Y)/\operatorname{Var}(X)$. Because $X$ is measured before assignment, $E[X]$ is the same in both arms, so the adjusted difference of means is unbiased for the same treatment effect.`,
      String.raw`Variance: $\operatorname{Var}(Y^{adj})=\operatorname{Var}(Y)-2\theta\operatorname{Cov}(X,Y)+\theta^2\operatorname{Var}(X)=\operatorname{Var}(Y)\,(1-\rho^2)$. With $\rho=0.7$ the variance is multiplied by $0.51$ and the standard error by $0.714$. Sample size scales with variance, so the requirement falls to about $0.51\times14{,}751\approx7{,}523$ per arm. The reduction in sample size is $\rho^2=49\%$.`,
      String.raw`Effect size sensitivity. Sample size is proportional to $1/\delta^2$ (via the variance term, only slightly changed). For $\delta=0.5$ pp with $p_2=0.105$: $n=7.8489\times(0.09+0.093975)/0.000025=57{,}760$ per arm, which is $3.9\times$ the original. Halving the detectable effect costs four times the traffic.`
    ],
    answer: String.raw`(a) $n=\dfrac{(z_{0.975}+z_{0.8})^2(p_1q_1+p_2q_2)}{\delta^2}=14{,}748\to14{,}749$ per arm (14,751 with the pooled-null variance). (b) With 5 interim looks the false positive rate is about 14.2% instead of 5%; use a fixed horizon, Pocock or O'Brien-Fleming boundaries ($z=2.415$ at every look for Pocock with 5 looks), or always-valid methods. (c) CUPED multiplies the variance by $1-\rho^2=0.51$, so the sample size drops to about 7,500 per arm. (d) For +0.5 pp, 57,760 per arm.`,
    check: "Normal-approximation power at n = 14,749 is 0.79995. A binomial simulation (200,000 trials of two groups) gave power 0.8001 at n = 14,749 and 0.8016 at n = 14,751, with a null false positive rate of 0.0504 and 0.0501. For peeking I simulated 1,000,000 null experiments with equally spaced looks: 0.0499 (1 look), 0.0831 (2), 0.1422 (5), 0.1933 (10), 0.2483 (20), 0.3734 (100 looks). The Pocock constant for 5 looks solved to 2.4147 (nominal p = 0.0157). For CUPED, 500,000 simulated users with rho = 0.7 gave theta = 0.698 and a variance ratio of 0.5114 (theory 0.51).",
    followups: [
      {
        question: "Why is it valid to use a covariate in CUPED, and what happens if the covariate is measured after treatment?",
        answer: [
          String.raw`If $X$ is measured before randomization, treatment cannot affect it, and $E[X]$ is equal in both arms, so subtracting $\theta(X-\bar X)$ does not shift the difference in means. The regression is only used to remove noise that is predictable from $X$, so it is unbiased and always (asymptotically) at least as efficient as the unadjusted difference.`,
          "If $X$ were measured after treatment and affected by it, the adjustment would remove a part of the treatment effect itself (post-treatment bias) and give a biased estimate. The covariate must be pre-treatment or unaffected by treatment.",
          "A user who is new and has no pre-period data gets X = 0 or the mean; the gain is then smaller, and CUPED gains depend on the proportion of returning users. Stratification (post-stratifying on X) achieves a similar variance reduction."
        ]
      },
      {
        question: "The experiment has a heavy-tailed revenue metric rather than a conversion rate. How does the analysis change?",
        answer: [
          String.raw`The sample-size formula is the same with $\operatorname{Var}$ replaced by the metric's variance, $n=2(z_{\alpha/2}+z_\beta)^2\sigma^2/\delta^2$, but $\sigma$ is typically very large relative to the mean for revenue because of whales, so required samples are huge.`,
          "Common remedies: winsorize or cap the metric, use CUPED with the pre-period revenue (often rho of 0.5 to 0.9, cutting the sample by 25% to 80%), take logs, or switch to a more sensitive proxy metric. Bootstrap confidence intervals or the delta method handle ratio metrics such as revenue per session.",
          "Also check sample ratio mismatch (the allocation actually realized versus planned), which signals a broken experiment more often than any statistical subtlety."
        ]
      }
    ],
    pitfalls: "Interviewers expect the sample-size formula to be written down and evaluated correctly (about 14,750 per arm, which is 29,500 in total), using both z-values (1.96 plus 0.84, not 1.96 alone), and a clear statement of why peeking is wrong: the false positive rate is inflated because the test is repeated, not because of bias. Common mistakes are using a one-sided z, forgetting the factor for two arms, mixing relative with absolute lifts, and claiming that CUPED reduces bias. Strong candidates give the 1 - rho^2 identity and the 1/delta^2 scaling."
  },
  "iq:monte-carlo-pi-variance-reduction": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Monte Carlo · CLT · antithetic and control variates",
    where: "Typical of quant research and quant developer interviews (Citadel, Jane Street, Goldman Sachs, JPMorgan)",
    question: String.raw`You estimate $\pi$ by throwing $n$ uniform points into the unit square and counting the fraction landing inside the quarter circle $x^2+y^2<1$: $\hat\pi=4\cdot\text{fraction}$. (a) Find the variance of one sample, and the number of samples needed for a 95% confidence interval of half-width 0.001 (and 0.000001). (b) Rewrite the problem as $\pi=4\int_0^1\sqrt{1-x^2}\,dx$ and estimate it with $f(U)=4\sqrt{1-U^2}$: what is the variance now? (c) Show how antithetic variates and a control variate reduce the variance, and quantify the gains in variance and in the number of samples needed.`,
    hints: [
      String.raw`Each point is a Bernoulli trial with success probability $p=\pi/4$ and the estimator multiplies it by 4. Then use the central limit theorem: the half-width is $1.96\sqrt{\sigma^2/n}$.`,
      String.raw`For antithetic variates use the pair $U$ and $1-U$; $f$ is monotone, so the two evaluations are negatively correlated. For the control variate choose $h(U)=1-U^2$, whose mean $2/3$ is known and which is closely related to $f=4\sqrt h$.`
    ],
    solution: [
      String.raw`Hit-or-miss variance. Let $B=\mathbf 1\{U^2+V^2<1\}$, a Bernoulli variable with $p=\pi/4$. The estimator averages $4B$, which has mean $\pi$ and variance $16p(1-p)=16\cdot\frac\pi4\left(1-\frac\pi4\right)=\pi(4-\pi)=2.6968$, standard deviation $1.642$.`,
      String.raw`CLT sample size. $\hat\pi\approx N(\pi,\ 2.6968/n)$, so a 95% interval has half-width $\varepsilon=1.96\sqrt{2.6968/n}$ and $$n=\frac{1.96^2\times2.6968}{\varepsilon^2}.$$ For $\varepsilon=0.01$: $n=1.04\times10^5$. For $\varepsilon=0.001$: $n=1.036\times10^7$. For $\varepsilon=10^{-6}$: $n=1.04\times10^{13}$. Each extra digit costs a factor 100, because the error decays only like $n^{-1/2}$.`,
      String.raw`Better integrand. Sampling $U$ uniform and averaging $f(U)=4\sqrt{1-U^2}$ also has mean $\pi$. Its variance is $E[f^2]-\pi^2=16\int_0^1(1-x^2)dx-\pi^2=\dfrac{32}3-\pi^2=0.7971$. This is $3.38\times$ smaller than hit-or-miss: the Bernoulli rounding throws away information that the height of the curve retains (and it uses one uniform instead of two).`,
      String.raw`Antithetic variates. Use pairs $(f(U),f(1-U))$ and average them. $f$ is monotone decreasing, so $f(U)$ and $f(1-U)$ are negatively correlated (Chebyshev's association inequality): $\operatorname{Cov}=E[f(U)f(1-U)]-\pi^2=-0.5776$, correlation $-0.7247$. The pair average has variance $\tfrac12\operatorname{Var}(f)(1+r)=\tfrac12(0.7971)(1-0.7247)=0.1097$.`,
      String.raw`Fair comparison: one pair costs two function evaluations, so compare with two independent evaluations whose average has variance $0.7971/2=0.3985$. The gain is $0.3985/0.1097=3.63$ per evaluation. Relative to hit-or-miss the cost-adjusted gain is $2.6968/0.2195=12.3$. Sample size for $\pm0.001$ falls from $1.04\times10^7$ to about $8.4\times10^5$ evaluations.`,
      String.raw`Control variate. Take $h(U)=1-U^2$ with known mean $E[h]=2/3$. Then $f=4\sqrt h$ is a smooth monotone function of $h$, so $\operatorname{Corr}(f,h)=0.9836$. Use $f(U)-c\,(h(U)-2/3)$ with the optimal $c^*=\operatorname{Cov}(f,h)/\operatorname{Var}(h)=2.945$. It is still unbiased because $E[h-2/3]=0$.`,
      String.raw`The variance becomes $\operatorname{Var}(f)(1-r^2)=0.7971\times(1-0.9836^2)=0.0260$. That is $30.7\times$ below plain $f(U)$ and $103.7\times$ below hit-or-miss. The sample size for a 95% half-width of 0.001 drops to $1.96^2\times0.0260/10^{-6}\approx1.0\times10^5$ from $1.04\times10^7$. Estimating $c^*$ from the same sample adds only an $O(1/n)$ bias.`,
      "Lesson: every method keeps the $n^{-1/2}$ rate, but the constant can be cut by two orders of magnitude by using knowledge of the integrand. To go beyond it you need structure: stratification or quasi-random sequences, which can achieve nearly $n^{-1}$ in low dimension."
    ],
    answer: String.raw`(a) One-sample variance $\pi(4-\pi)=2.6968$; $n=1.96^2\times2.6968/\varepsilon^2=1.04\times10^7$ for $\varepsilon=0.001$ and $1.04\times10^{13}$ for $\varepsilon=10^{-6}$. (b) $\operatorname{Var}(4\sqrt{1-U^2})=32/3-\pi^2=0.7971$, $3.4\times$ lower. (c) Antithetic pairs: variance per evaluation 0.2195, a 3.6$\times$ gain over plain $f$ (12$\times$ over hit-or-miss). Control variate $1-U^2$: correlation 0.9836, variance 0.0260, a $30.7\times$ gain over $f$ (about $104\times$ over hit-or-miss), so about $10^5$ samples give $\pm0.001$.`,
    check: "Exact integrals with scipy: Var(f) = 0.797062 (32/3 - pi^2 = 0.797062), Cov(f(U), f(1-U)) = -0.57761, correlation of f with 1-U^2 = 0.98356, c* = 2.9452. Simulation with 1,000,000 uniforms: hit-or-miss sample variance 2.692 (theory 2.697), antithetic pair-average variance 0.10985 (x2 = 0.2197), control-variate variance 0.02609 with mean 3.14139. The CLT sample sizes were computed as 10,359,897 for epsilon = 0.001 and 103,599 for 0.01.",
    followups: [
      {
        question: String.raw`Prove that the control-variate variance is $\operatorname{Var}(f)(1-r^2)$ and that the optimal coefficient is $c^*=\operatorname{Cov}(f,h)/\operatorname{Var}(h)$.`,
        answer: [
          String.raw`For any $c$, $\operatorname{Var}(f-c\,h)=\operatorname{Var}(f)-2c\operatorname{Cov}(f,h)+c^2\operatorname{Var}(h)$, a quadratic in $c$ minimized at $c^*=\operatorname{Cov}(f,h)/\operatorname{Var}(h)$.`,
          String.raw`Substituting gives $\operatorname{Var}(f)-\dfrac{\operatorname{Cov}(f,h)^2}{\operatorname{Var}(h)}=\operatorname{Var}(f)(1-r^2)$ where $r$ is the correlation between $f$ and $h$. With $r=0.9836$, $1-r^2=0.0326$.`,
          "It is a regression: the control variate removes the part of f that is linearly predictable from a quantity with known mean, which is the same mechanism as CUPED in A/B testing."
        ]
      },
      {
        question: "Why do antithetic variates give no benefit, and even double the cost, for an integrand like f(x) = (x - 0.5)^2?",
        answer: [
          "This $f$ is symmetric about $0.5$, so $f(1-U)=f(U)$ exactly. The correlation between the pair is $+1$, the pair average has the same variance as a single evaluation, and you paid for two evaluations. The gain is $0.5$, a net loss.",
          "Antithetic sampling needs monotonicity (or at least a negative correlation between f(U) and f(1-U)). For symmetric integrands, a better trick is to integrate over half the interval, or to use an even-odd decomposition, which removes the redundant evaluation.",
          "More generally, always measure the correlation in a pilot run, and compare variance per unit of computation, not per sample."
        ]
      }
    ],
    pitfalls: "Interviewers check that you identify the Bernoulli variance and convert the CLT into a sample size (about ten million samples for three digits, a hundred times more per extra digit). A frequent mistake is to report the variance of the indicator (p(1-p)) without the factor 16 for the scaling by 4, or to compare variance reduction techniques per sample rather than per unit of cost. Strong candidates explain why antithetic variates need monotonicity, derive the control variate coefficient, and mention stratification and quasi-Monte Carlo."
  },
  "iq:reservoir-sampling-weighted-distributed": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Streaming algorithms · induction · order statistics",
    where: "Typical of big tech and AI lab coding and probability interviews (Google, Meta, Amazon, OpenAI)",
    question: String.raw`A stream has unknown length. You must maintain a sample of $k$ items such that, after $n\ge k$ items, every $k$-subset is equally likely. (a) State Algorithm R and prove its uniformity by induction. (b) Items now carry positive weights $w_i$. Show that giving each item the key $u_i^{1/w_i}$ with $u_i\sim U(0,1)$ and keeping the $k$ largest keys samples proportionally to weight; for $k=1$ prove $P(\text{item }i)=w_i/\sum_jw_j$. Is the inclusion probability of item $i$ equal to $kw_i/\sum_jw_j$ when $k>1$? (c) The stream is split across machines. How do you combine their reservoirs?`,
    hints: [
      String.raw`Algorithm R: keep the first $k$ items. For item number $i>k$, draw $j$ uniformly from $\{1,\dots,i\}$; if $j\le k$, replace slot $j$ by item $i$. For the induction, count how a fixed target subset can arise at step $n$, depending on whether item $n$ belongs to it.`,
      "For (b), the key $u^{1/w}$ has CDF $x^w$ on $(0,1)$. For (c), compare which items can be in the global top $k$ by key."
    ],
    solution: [
      String.raw`Claim: after processing $n\ge k$ items the reservoir is a uniformly random $k$-subset of the first $n$ items, i.e. each subset has probability $1/\binom nk$. Base case $n=k$: the only subset is the whole set, probability $1=1/\binom kk$.`,
      String.raw`Step: assume the claim for $n-1$. Fix a target subset $T$ of size $k$ and consider item $n$. Case 1: $n\notin T$. The reservoir before step $n$ must equal $T$ (probability $1/\binom{n-1}k$), and item $n$ must be rejected: $j>k$, probability $1-k/n=(n-k)/n$. Contribution: $\dfrac{n-k}{n}\cdot\dfrac1{\binom{n-1}k}$.`,
      String.raw`Case 2: $n\in T$. The previous reservoir must be $(T\setminus\{n\})\cup\{x\}$ for some $x\in\{1,\dots,n-1\}\setminus T$: there are $n-1-(k-1)=n-k$ choices, each with probability $1/\binom{n-1}k$. Then item $n$ must be accepted (probability $k/n$) and must land in the slot holding $x$ (probability $1/k$): together $1/n$. Contribution: $(n-k)\cdot\dfrac1{\binom{n-1}k}\cdot\dfrac1n$.`,
      String.raw`Both cases give the same value $\dfrac{n-k}{n\binom{n-1}k}$, and since $\binom nk=\dfrac n{n-k}\binom{n-1}k$, the probability is $1/\binom nk$. The two cases cannot occur together, so $P(T)=1/\binom nk$. Marginally every item is present with probability $k/n$ (also visible by telescoping: item $i>k$ enters with $k/i$ and survives step $m$ with $1-\frac1m$, so $\frac ki\prod_{m=i+1}^n\frac{m-1}m=\frac kn$).`,
      String.raw`Cost: $O(k)$ memory, $O(1)$ per item. The expected number of replacements after the first $k$ is $\sum_{i=k+1}^nk/i=k(H_n-H_k)\approx k\ln(n/k)$: for $k=10$ and $n=10^4$ it is $68.6$. Replacements become rare, which lets you skip ahead (Algorithm L).`,
      String.raw`Weighted, $k=1$. For key $K_i=u_i^{1/w_i}$ we have $P(K_i\le x)=P(u_i\le x^{w_i})=x^{w_i}$, with density $w_ix^{w_i-1}$. The item with the largest key wins: $$P(i\text{ wins})=\int_0^1w_ix^{w_i-1}\prod_{j\ne i}x^{w_j}\,dx=w_i\int_0^1x^{W-1}dx=\frac{w_i}W,\qquad W=\sum_jw_j.$$`,
      String.raw`Weighted, $k>1$. Note $-\ln K_i=-\ln(u_i)/w_i\sim\operatorname{Exp}(\text{rate }w_i)$: the largest keys are the smallest independent exponential clocks. The first clock to ring is item $i$ with probability $w_i/W$, and by memorylessness the next is chosen among the remaining items with probabilities proportional to their weights. So the top-$k$ set is a sample drawn successively without replacement, with $P(i_1,i_2)=\frac{w_{i_1}}{W}\cdot\frac{w_{i_2}}{W-w_{i_1}}$.`,
      "This is not \"inclusion probability $kw_i/W$\". Example weights $(1,1,1,5)$, $k=2$: $kw_i/W$ would give $1.25$ for the heavy item, which is impossible. The true inclusion probabilities are $0.369,0.369,0.369$ and $0.893$. With weights $(1,2,3,4)$ and $k=2$ they are $0.235,0.441,0.608,0.716$ instead of $0.2,0.4,0.6,0.8$. Exact fixed-size inclusion proportional to weight needs other schemes (Poisson/systematic with Horvitz-Thompson).",
      "Distributed. Give every item its key (a uniform tag for the unweighted case, $u^{1/w}$ for the weighted). Each machine keeps its local top $k$ by key. An item in the global top $k$ is certainly in the top $k$ of its own machine, so the union of the local reservoirs contains the global top $k$. Merge by taking the $k$ best of the union, which gives exactly the same result (and distribution) as a single pass.",
      String.raw`Keyless unweighted merge: if the two reservoirs $S_1,S_2$ are uniform $k$-samples of $n_1$ and $n_2$ items, draw $K\sim\operatorname{Hypergeometric}(n_1+n_2,n_1,k)$, take $K$ random items of $S_1$ and $k-K$ of $S_2$. A random sub-sample of a uniform sample is uniform, and $K$ has the law of the number of items of a uniform global $k$-subset that fall in part 1, so the result is a uniform $k$-subset of the union. The sizes $n_1,n_2$ must be tracked.`
    ],
    answer: String.raw`Algorithm R keeps item $i>k$ with probability $k/i$ in a random slot; induction shows every $k$-subset has probability $1/\binom nk$ (both cases give $\frac{n-k}{n\binom{n-1}k}$). Keys $u^{1/w}$ with the top-$k$ rule give successive weighted sampling without replacement: for $k=1$, $P(i)=w_i/W$ since $\int_0^1w_ix^{W-1}dx=w_i/W$; for $k>1$ inclusion probabilities are not $kw_i/W$. To merge shards, take the best $k$ keys of the union of local top-$k$ sets, or use the hypergeometric merge with sizes $n_1,n_2$.`,
    check: "Algorithm R with n = 10, k = 3 over 600,000 runs: inclusion frequencies 0.2990 to 0.3017 (theory 0.3) and a chi-square of 116.7 on the 120 subsets (119 degrees of freedom, p = 0.54). Weighted keys with weights (1,2,3,4): k = 1 frequencies 0.0999, 0.2001, 0.3000, 0.4000 (theory 0.1 to 0.4); for k = 2 the six pair frequencies matched exact successive sampling within 0.001 (for example 0.3707 against 0.3714 for the pair of weights 3 and 4). Hypergeometric merge of shards with 6 and 4 items (1,000,000 merges): chi-square 114.6 on 119 degrees of freedom, p = 0.60. Exact inclusion probabilities were computed by enumeration.",
    followups: [
      {
        question: "A candidate draws j uniformly from {1,...,i+1} instead of {1,...,i} at step i. What goes wrong? Show it for k = 1.",
        answer: [
          "For $k=1$ the correct rule replaces the stored item with item $i$ with probability $1/i$. With $i+1$ values item $i$ is accepted with probability $1/(i+1)$ instead.",
          "Take $n=2$: the second item replaces the first with probability $1/3$, so the first item survives with probability $2/3$ and the second has $1/3$, not $1/2$ each. The sample is biased toward early items, and the bias compounds with $n$.",
          "Off-by-one errors in the range of the random index are the most common bug. A good test is to run the algorithm thousands of times on a small stream and check the inclusion frequencies against k/n."
        ]
      },
      {
        question: String.raw`Why do we only need about $k\ln(n/k)$ random numbers if we are clever? Describe the skipping idea.`,
        answer: [
          String.raw`The number of replacements is only $k(H_n-H_k)\approx k\ln(n/k)$ ($68.6$ for $k=10$, $n=10^4$), but the naive algorithm draws one random number per item.`,
          "Algorithm L (Li, 1994) draws the number of items to skip until the next replacement directly from its distribution, using the running maximum of the keys in the reservoir (the threshold). It then jumps over the skipped items without touching them, doing O(k(1 + log(n/k))) random draws in expectation.",
          "This matters for very long streams or when reading an item is expensive, for example when the stream is a file on disk and skipping means seeking."
        ]
      }
    ],
    pitfalls: "Interviewers test whether you can prove uniformity (not just assert it) by induction over the two cases, and whether you notice that weighted sampling with k > 1 does not give inclusion probability proportional to weight. Common mistakes: sampling j from 0..n-1 versus 1..n inconsistently, treating weights as probabilities with replacement, and forgetting that merging needs the stream sizes or random keys. Strong candidates give the exponential-clock view of u^(1/w) and the key-based merge, and discuss the O(k log(n/k)) replacement count."
  },
  "iq:rand7-from-rand5-expected-calls": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Random number generation · rejection sampling · Markov chains",
    where: "Typical of big tech coding-and-probability interviews (Google, Meta, Amazon, Microsoft) and quant developer roles",
    question: String.raw`You have a function rand5() that returns each of 1 to 5 with probability 1/5, independently across calls. (a) Build rand7() returning each of 1 to 7 with probability exactly 1/7 using a rejection scheme, and prove it is uniform. (b) What is the expected number of rand5 calls per rand7? (c) Why is $(a+b)\bmod7$ with $a,b$ from rand5 wrong, and by how much? (d) Show how to recycle the randomness that rejection throws away, and compute the new expected number of calls. What is the lowest possible?`,
    hints: [
      "Two calls give a uniform value on 25 outcomes. Find the largest multiple of 7 below 25 and discard the rest.",
      String.raw`When you reject, the discarded outcome is still uniform on the remaining outcomes (here 4 of them) and carries information. Track a uniform integer $V\in\{0,\dots,m-1\}$ as the "state", and refill it with another rand5 whenever $m<7$.`
    ],
    solution: [
      String.raw`Construction. Call rand5 twice, getting $a,b$, and set $v=5(a-1)+b$. Because $(a-1,b-1)$ is a two-digit base-5 number, $v$ is uniform on $\{1,\dots,25\}$. If $v\le21$, return $((v-1)\bmod7)+1$; otherwise discard and repeat.`,
      String.raw`Uniformity. Conditional on acceptance, $v$ is uniform on $\{1,\dots,21\}$ (rejection preserves the relative probabilities of the accepted values). Each residue class modulo 7 appears exactly $21/7=3$ times, so each output has probability $3/21=1/7$.`,
      String.raw`Expected calls. Each round uses 2 calls and succeeds with probability $21/25$, independently of the past. The number of rounds is geometric with mean $25/21$. By Wald's identity the expected number of calls is $$2\cdot\frac{25}{21}=\frac{50}{21}=2.381.$$ The probability of needing more than one round is $4/25=16\%$.`,
      String.raw`The tempting alternative. $a+b$ is on $\{2,\dots,10\}$ with a triangular distribution: probabilities $0.04,0.08,0.12,0.16,0.20,0.16,0.12,0.08,0.04$. Reducing modulo 7 gives residue 0: $0.16$, residues 1 to 4: $0.12$ each, residue 5: $0.16$, residue 6: $0.20$. The most likely output is $0.20/0.1429=1.4$ times too likely. Sums of uniform variables are never uniform.`,
      String.raw`Recycling. When $v\in\{22,\dots,25\}$ the number $v-22$ is uniform on 4 outcomes, which is $\log_25=2$ bits of fresh randomness thrown away. Maintain an integer $V$ uniform on $\{0,\dots,m-1\}$ (start with $m=1$). While $m<7$: $V\leftarrow5V+(\text{rand5}-1)$, $m\leftarrow5m$. Then let $q=7\lfloor m/7\rfloor$. If $V<q$ output $V\bmod7$ and keep $\lfloor V/7\rfloor$ as the new state (uniform on $q/7$ values, independent of the output); otherwise keep $V-q$ (uniform on $m-q$ values).`,
      String.raw`Validity: given $V$ uniform on $\{0,\dots,q-1\}$, the pair $(V\bmod7,\lfloor V/7\rfloor)$ is uniform on $\{0,\dots,6\}\times\{0,\dots,q/7-1\}$, so the output is uniform and independent of the leftover state; given $V\ge q$, $V-q$ is uniform on the rest. The recycled state is a legitimate uniform variable independent of past outputs, so outputs stay uniform and independent.`,
      String.raw`The states reachable from $m=1$ are $m\in\{1,2,3,4,6\}$, with these transitions (calls needed to reach $m\ge7$, then accept or reject): $m=1$: 2 calls (25 values, $q=21$): accept $21/25\to3$, reject $4/25\to4$. $m=3$: 1 call (15, $q=14$): accept $14/15\to2$, reject $1/15\to1$. $m=2$: 1 call (10, $q=7$): $7/10\to1$, $3/10\to3$. $m=4$: 1 call (20, $q=14$): $14/20\to2$, $6/20\to6$. $m=6$: 1 call (30, $q=28$): $28/30\to4$, $2/30\to2$.`,
      String.raw`The stationary distribution over $(1,2,3,4,6)$ is $\left(\frac6{23},\frac{118}{345},\frac{37}{115},\frac4{69},\frac2{115}\right)$. The expected calls per attempt are $1+\pi_1=29/23$ (one call always, a second when $m=1$) and the expected outputs per attempt are $469/575=0.8157$. Therefore $$E[\text{calls per output}]=\frac{29/23}{469/575}=\frac{725}{469}=1.5458,$$ a 35% reduction from 2.381.`,
      String.raw`Lower bound. A uniform value on 7 outcomes carries $\log_27$ bits and one rand5 call supplies at most $\log_25$ bits, so any scheme needs at least $\log_57=\ln7/\ln5=1.209$ calls per output on average. The recycling scheme is within 28% of this; schemes that batch many calls and extract several base-7 digits approach the bound.`
    ],
    answer: String.raw`Use $v=5(a-1)+b$ and accept $v\le21$, returning $((v-1)\bmod7)+1$. The expected number of rand5 calls is $2\cdot25/21=50/21=2.381$. $(a+b)\bmod7$ is biased (outputs occur with probabilities 0.12 to 0.20). Recycling the rejected remainder reduces the expected calls to $725/469=1.546$, and no scheme can beat $\log_57=1.209$.`,
    check: "Simulation of 700,000 basic rand7 outputs used 2.3808 calls per output on average (50/21 = 2.3810), with frequencies 0.1422 to 0.1438 (1/7 = 0.1429). The recycling scheme over 700,000 outputs used 1.5452 calls per output with frequencies 0.1423 to 0.1433. The exact Markov-chain calculation with fractions gave 725/469 = 1.54584 and the stationary probabilities listed above (they sum to 1). The pmf of (a+b) mod 7 was computed exactly as 0.16, 0.12, 0.12, 0.12, 0.12, 0.16, 0.20.",
    followups: [
      {
        question: "Generalize the basic scheme to randM from randN. Is using three rand5 calls (125 outcomes) better than two for rand7? Give the expected calls for rand10 from rand7.",
        answer: [
          String.raw`With $r$ calls there are $N^r$ outcomes; accept the first $M\lfloor N^r/M\rfloor$. The expected number of calls is $r\cdot\dfrac{N^r}{M\lfloor N^r/M\rfloor}$.`,
          String.raw`For rand7 from rand5 with $r=3$: $125$ outcomes, $17\times7=119$ accepted, so the expected calls are $3\cdot125/119=3.151$, worse than $2.381$ for $r=2$, because three calls pay for an extra call while wasting only $6/125$. For $r=1$ it is impossible ($5<7$).`,
          String.raw`For rand10 from rand7 with $r=2$: $49$ outcomes, $40$ accepted, expected calls $2\cdot49/40=2.45$. The classic interview follow-up is to notice that any $r$ is valid but the cost per output depends on how little is rejected, and then to recycle the remainder as above.`
        ]
      },
      {
        question: "Why does the recycled randomness remain independent of the earlier outputs, and what would be a subtle bug in an implementation that reuses the leftover digit?",
        answer: [
          String.raw`The state $V$ is a uniform integer on $\{0,\dots,m-1\}$ whose value is independent of all previous outputs: after an acceptance we retain $\lfloor V/7\rfloor$, which is independent of $V\bmod7$ because $V$ is uniform on a multiple of 7; after a rejection we retain $V-q$, which is uniform on the remaining outcomes by conditioning.`,
          String.raw`A subtle bug is to keep $V\bmod 7$ or the rejected value without correct rescaling of $m$: for example, keeping $v-22$ (uniform on 4 values) but then treating it as uniform on 5 values biases the next output. The state must always carry its exact range $m$.`,
          "Another bug is to reuse a part of the accepted value as extra randomness without proving independence, for instance keeping v itself. Always check independence by enumerating the joint distribution of (output, state)."
        ]
      }
    ],
    pitfalls: "Interviewers want the rejection construction, a proof that conditioning on acceptance preserves uniformity, and the exact expected-call count 50/21 via a geometric argument. Common mistakes: using (a+b) mod 7, using a single call and scaling, computing the expected calls as 25/21 (forgetting the two calls per round), and claiming that any recycling scheme is automatically unbiased. Strong candidates raise the information-theoretic bound of log base 5 of 7 and describe the state (V, m) formulation."
  },
  "iq:birthday-bound-id-collisions": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Probability approximations · systems design",
    where: "Typical of big tech and AI lab systems-and-probability interviews (Google, Meta, Amazon, OpenAI, Anthropic)",
    question: "A system assigns each new object an ID drawn uniformly at random from $N=2^{64}$ values, independently, with no collision check. (a) Derive an accurate approximation for the probability of at least one collision among $n$ IDs. (b) How large must $n$ be for a 50% chance of a collision? (c) What is the collision probability for $n=10^9$ and $n=10^{10}$? (d) How many bits are needed to keep the collision probability below $p$ for $n$ IDs? Evaluate for $n=10^{10}$ and $p=10^{-9}$, and for $n=10^{12}$ and $p=10^{-15}$.",
    hints: [
      String.raw`The probability of no collision is $\prod_{i=0}^{n-1}(1-i/N)$. Use $1-x\approx e^{-x}$ for small $x$, then $\sum i=n(n-1)/2$.`,
      "For (d), the probability is small, so the collision probability is about the expected number of colliding pairs, n(n-1)/(2N). Solve for N and take a logarithm base 2."
    ],
    solution: [
      String.raw`Exact formula. The $i$-th ID (counting from 0) avoids the $i$ earlier ones with probability $1-i/N$, so $$P(\text{no collision})=\prod_{i=0}^{n-1}\left(1-\frac iN\right).$$ Using $1-x\le e^{-x}$ gives $P(\text{no collision})\le e^{-n(n-1)/(2N)}$, so $P(\text{collision})\ge1-e^{-n(n-1)/(2N)}$. The union bound over pairs gives the upper bound $P(\text{collision})\le\binom n2/N$.`,
      String.raw`Accuracy. Expanding $\ln(1-x)=-x-x^2/2-\dots$ shows the neglected terms sum to about $n^3/(6N^2)$, which is below $10^{-10}$ at $n=5\times10^9$ and $N=1.84\times10^{19}$, so the exponential approximation $P\approx1-\exp\left(-\dfrac{n(n-1)}{2N}\right)$ is excellent in the regime $n\ll N$.`,
      String.raw`Half-way point. Set $\dfrac{n(n-1)}{2N}=\ln2$, so $n\approx\sqrt{2N\ln2}=1.1774\sqrt N$. With $\sqrt N=2^{32}=4.295\times10^9$ this gives $$n_{50}\approx5.057\times10^9.$$ Solving the exact log-gamma expression numerically gives $n=5.0569375\times10^9$, in agreement to 9 digits. So about 5 billion IDs (roughly $1.18\sqrt N$) make a collision a coin flip, far smaller than the 18 quintillion possible IDs.`,
      String.raw`Concrete risks. For $n=10^9$: $\dfrac{n(n-1)}{2N}=0.0271$, so $P=1-e^{-0.0271}=2.67\%$. For $n=10^{10}$: the exponent is $2.71$ and $P=1-e^{-2.71}=93.3\%$. For $n=10^6$: $2.7\times10^{-8}$. A billion IDs is therefore not safe with 64 random bits if one collision is costly, even though the space looks astronomically large.`,
      String.raw`Number of bits. For small target $p$, $P\approx n^2/(2N)$, so we need $N\ge\dfrac{n^2}{2p}$, i.e. $$b\ge2\log_2n+\log_2\frac1p-1.$$ For $n=10^{10}$ and $p=10^{-9}$: $N\ge5\times10^{28}$, $b\ge95.3$, so use 96 bits. For $n=10^{12}$ and $p=10^{-15}$: $N\ge5\times10^{38}$, $b\ge128.6$, so 129 bits (128 bits would give $1.5\times10^{-15}$). Each factor of 10 in $n$ costs 6.6 extra bits.`,
      String.raw`Counting pairs. The number of colliding pairs is approximately Poisson with mean $\lambda=n(n-1)/(2N)$, which is how the formula arises and why it extends to expected duplicates: at $n=10^9$ the expected number of colliding pairs is 0.0271. The time of the first collision is roughly Rayleigh with $P(T>n)\approx e^{-n^2/2N}$: median $1.1774\sqrt N$ and mean $\sqrt{\pi N/2}=1.2533\sqrt N$.`,
      String.raw`Engineering conclusions: random IDs without a uniqueness check need roughly $2\log_2n+\log_2(1/p)$ bits; UUIDv4 has 122 random bits, and for $p=10^{-9}$ the safe volume is $\sqrt{2\cdot2^{122}\cdot10^{-9}}=1.03\times10^{14}$ IDs. Alternatively use a unique constraint and retry on conflict, which makes the collision rate irrelevant for correctness and only a performance concern.`
    ],
    answer: String.raw`$P(\text{collision})\approx1-\exp\left(-\dfrac{n(n-1)}{2N}\right)$. For $N=2^{64}$, 50% is reached at $n\approx1.1774\sqrt N=5.06\times10^9$. $n=10^9$ gives $2.67\%$ and $n=10^{10}$ gives $93.3\%$. The ID length for risk $p$ is $b\ge2\log_2n+\log_2(1/p)-1$ bits: 96 bits for $n=10^{10}$, $p=10^{-9}$; 129 bits for $n=10^{12}$, $p=10^{-15}$.`,
    check: "I evaluated the exact probability with high-precision log-gamma (mpmath): n = 5.06e9 gives 0.500420 (approximation 0.500420), n = 1e9 gives 0.0267410 (approximation 0.0267410), n = 1e10 gives 0.933497, and the exact 50% point is n = 5,056,937,541 against the approximation 5,056,937,541. A simulation with N = 2^20 (30,000 trials) gave a median first-collision time of 1201 (theory 1205.7), a mean of 1280.1 (theory 1284.1), and P(collision by n=1206) = 0.503. The 23-person case gives 0.5073 exactly.",
    followups: [
      {
        question: "A hash table uses a 32-bit hash of each key. How many distinct keys give a 50% chance that two share a hash? What about SHA-1 (160 bits) and SHA-256 as collision-resistant hashes?",
        answer: [
          String.raw`For 32 bits: $1.1774\times2^{16}=77{,}163$ keys. So a table with just 77,000 keys likely contains a full-hash collision, and hash tables must handle collisions in any case.`,
          String.raw`For a $b$-bit hash the generic collision attack costs about $2^{b/2}$ evaluations: $1.1774\times2^{80}=1.42\times10^{24}$ for SHA-1 and $1.1774\times2^{128}=4.0\times10^{38}$ for SHA-256. The second is out of reach; this is why 256-bit output is used for collision resistance and why a 128-bit hash gives only 64 bits of collision security.`,
          "Note the distinction between collision resistance (birthday, 2^(b/2)) and preimage resistance (finding a specific input, 2^b)."
        ]
      },
      {
        question: "Check the classic birthday problem with $N=365$. Why must you use $n(n-1)$ rather than $n^2$ in the approximation?",
        answer: [
          String.raw`With $n=23$, $n(n-1)/(2N)=506/730=0.6932\approx\ln2=0.6931$, so $P\approx1-e^{-0.6932}=0.5000$ and the exact value is $0.5073$. Using $n^2/(2N)=0.7247$ instead would give $1-e^{-0.7247}=0.516$, and the cutoff $\sqrt{2N\ln2}=22.5$ is only a rough guide at this small $n$.`,
          String.raw`The correct count of pairs is $\binom n2=n(n-1)/2$; for large $n$ the difference is negligible, but for $n\approx23$ the factor $(n-1)/n=0.957$ matters at the 4% level.`,
          "The remaining gap between 0.5000 and the exact 0.5073 comes from the higher-order terms of the series for ln(1 - x), mainly n^3/(6N^2) = 0.0152: the exact exponent is 0.7078 rather than 0.6932, and 1 - e^-0.7078 = 0.5073."
        ]
      }
    ],
    pitfalls: "Interviewers want the product formula, the exponential approximation, and the square-root scaling: a collision after about sqrt(N) draws, not N/2. Common mistakes are saying 2^63 draws are needed, using n^2/N instead of n^2/(2N), and forgetting that the answer depends on the risk tolerance. Strong candidates convert it to a rule for choosing ID length (2 log2 n + log2(1/p) - 1 bits), contrast random IDs with unique-constraint-plus-retry, and connect it to hash collision security (2^(b/2))."
  },
  "iq:german-tank-problem-estimator": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Frequentist estimation · bias and variance · order statistics",
    where: "Typical of quant research, data science and AI lab interviews (Jane Street, Two Sigma, Google, DeepMind)",
    question: String.raw`Tanks are numbered $1,2,\dots,N$ with $N$ unknown. You observe $k$ serial numbers drawn uniformly without replacement, with maximum $m$. (a) Show that the maximum-likelihood estimate of $N$ is $m$, find $E[M]$, and show that the estimate is biased. (b) Show that $\hat N=m+m/k-1$ is unbiased and compute its variance. (c) For $k=5$ and $m=60$, give the point estimate, a standard error, and a 95% upper confidence bound for $N$. (d) Compare with the estimator $2\bar x-1$.`,
    hints: [
      String.raw`The likelihood of any sample with maximum $m$ is $1/\binom Nk$ for $N\ge m$. For the distribution of the maximum count samples whose largest element is exactly $m$: $\binom{m-1}{k-1}$ of them.`,
      String.raw`Use the identity $m\binom{m-1}{k-1}=k\binom mk$ and the hockey-stick identity $\sum_{m=k}^N\binom mk=\binom{N+1}{k+1}$. For the variance compute $E[M(M+1)]$ with $m(m+1)\binom{m-1}{k-1}=k(k+1)\binom{m+1}{k+1}$.`
    ],
    solution: [
      String.raw`Likelihood. Given $N$, each $k$-subset of $\{1,\dots,N\}$ has probability $1/\binom Nk$, and the sample is possible only if $N\ge m$. So $L(N)=1/\binom Nk$ for $N\ge m$, which decreases in $N$: the MLE is the smallest feasible value, $\hat N_{ML}=m$. It is obviously too low, because the true maximum is at least $m$.`,
      String.raw`Distribution of the sample maximum $M$: the number of $k$-subsets with maximum exactly $m$ is $\binom{m-1}{k-1}$, so $P(M=m)=\binom{m-1}{k-1}/\binom Nk$ for $m=k,\dots,N$.`,
      String.raw`Expectation. Using $m\binom{m-1}{k-1}=k\binom mk$ and $\sum_{m=k}^N\binom mk=\binom{N+1}{k+1}$: $$E[M]=\frac{k\binom{N+1}{k+1}}{\binom Nk}=\frac{k(N+1)}{k+1}.$$ The bias is $E[M]-N=-\dfrac{N-k}{k+1}<0$. For $N=100$, $k=5$: $E[M]=84.17$, bias $-15.83$ (the maximum of five draws typically misses the top 16%).`,
      String.raw`Unbiased estimator. Define $T=\dfrac{k+1}kM-1=M+\dfrac Mk-1$. Then $E[T]=\dfrac{k+1}{k}\cdot\dfrac{k(N+1)}{k+1}-1=N$. Interpretation: the $k$ observed numbers split $\{1,\dots,m\}$ into $k$ gaps with an average size of $(m-k)/k$; the best guess is that the unseen part above $m$ has one more such gap, so $\hat N=m+(m-k)/k=m+m/k-1$. For $k=1$ it reduces to $2m-1$, the usual estimator for a single uniform observation.`,
      String.raw`Variance. From $m(m+1)\binom{m-1}{k-1}=k(k+1)\binom{m+1}{k+1}$ and $\sum_{m=k}^N\binom{m+1}{k+1}=\binom{N+2}{k+2}$ we get $E[M(M+1)]=\dfrac{k(N+1)(N+2)}{k+2}$. Therefore $$\operatorname{Var}(M)=E[M(M+1)]-E[M]-E[M]^2=\frac{k(N-k)(N+1)}{(k+1)^2(k+2)},$$ and $\operatorname{Var}(T)=\left(\dfrac{k+1}k\right)^2\operatorname{Var}(M)$ gives $$\operatorname{Var}(T)=\frac{(N-k)(N+1)}{k(k+2)}.$$ For $N=100$, $k=5$: $274.1$, standard deviation $16.56$.`,
      String.raw`Numbers: $k=5$, $m=60$: $\hat N=60+12-1=71$. Plugging $N\approx71$ into the variance: $\operatorname{sd}=\sqrt{\dfrac{66\cdot72}{5\cdot7}}=11.65$. As a consistency check, if $N=71$ then $E[M]=5\cdot72/6=60$: exactly the observed value. So 71 is the $N$ for which the observed maximum is the expected maximum.`,
      String.raw`Confidence bound. Since $P(M\le m)=\binom mk/\binom Nk$, the data are unlikely under large $N$. $P(M\le60\mid N)=\binom{60}5/\binom N5$ is $0.419$ at $N=71$ and falls below 5% first at $N=108$ (0.0490, whereas $N=107$ gives 0.0514). So we reject $N\ge108$ and the one-sided 95% upper confidence bound is $N\le107$. The plausible range is $[60,107]$, heavily skewed to the right of the point estimate 71.`,
      String.raw`Comparison. The method-of-moments estimator $2\bar x-1$ is also unbiased, but has variance $\dfrac{(N+1)(N-k)}{3k}$, which is a factor $\dfrac{k+2}3$ larger: $7/3=2.33$ for $k=5$. The estimator $T$ uses the sufficient statistic $M$ and is the minimum-variance unbiased estimator ($M$ is complete and sufficient). The standard error of $T$ decays like $N/k$, faster than the $1/\sqrt k$ of typical estimators, because the information is in the extreme value.`
    ],
    answer: String.raw`MLE $=m$, with $E[M]=k(N+1)/(k+1)$, so it is biased low by $(N-k)/(k+1)$. The unbiased estimator is $\hat N=m+m/k-1$ with $\operatorname{Var}(\hat N)=\dfrac{(N-k)(N+1)}{k(k+2)}$. For $k=5$, $m=60$: $\hat N=71$, standard error about $11.7$, and the one-sided 95% bound $N\le107$. The estimator $2\bar x-1$ has $(k+2)/3=2.33$ times the variance.`,
    check: "A simulation of 200,000 samples with N = 100, k = 5: mean of the maximum 84.10 (theory 84.17), mean of the unbiased estimator 99.92, variance 274.6 (theory 274.14, sd 16.56). The method-of-moments estimator 2*mean - 1 had mean 99.95 and variance 640.8 (theory 639.7), a variance ratio of 2.334 (theory 7/3). MSE was 443.5 for the maximum and 274.6 for the unbiased estimator. Exact sums: E[M] = 84.1667 for N = 100, k = 5. The variance algebra was verified symbolically (sympy). The tail probabilities C(60,5)/C(N,5) were computed exactly: 0.4195 at N = 71, 0.0514 at N = 107, 0.0490 at N = 108.",
    followups: [
      {
        question: "Suppose serial numbers are drawn with replacement. Does the MLE change? Is the bias larger or smaller?",
        answer: [
          String.raw`The likelihood becomes $(1/N)^k$ for $N\ge m$, still decreasing in $N$, so the MLE is again $m$.`,
          String.raw`The distribution of the maximum is $P(M\le m)=(m/N)^k$. For $N=100$ and $k=5$ the exact mean is $E[M]=\sum_mm\left[(m/N)^k-((m-1)/N)^k\right]=83.83$, against 84.17 without replacement. The bias is $-16.17$: slightly larger, since repeated draws waste information.`,
          "The continuous analogue (uniform on (0, theta)) has the same shape: E[M] = k theta/(k+1), and the corrected estimator is (k+1)m/k. The discrete formula m + m/k - 1 differs by the -1, which accounts for serial numbers starting at 1."
        ]
      },
      {
        question: "How does the relative accuracy of the estimator scale with the number of observed tanks, and why is it so good compared with estimating a mean?",
        answer: [
          String.raw`For $N\gg k$: $\operatorname{sd}(\hat N)\approx N/\sqrt{k(k+2)}\approx N/k$. So the relative error is about $1/k$: with 10 serial numbers the error is about 9% of $N$, with 100 about 1%. The method-of-moments estimator has relative error $\approx1/\sqrt{3k}$, which is 18% at $k=10$.`,
          "The estimator is super-efficient because the likelihood is not smooth in N: it jumps from zero to its maximum at N = m, so the information about N concentrates in the extreme observation. This is the same phenomenon as estimating the endpoint of a uniform distribution, where error is O(1/k), not O(1/sqrt(k)).",
          "In practice this was reportedly very effective in World War II: statisticians' estimates of German monthly tank production were much closer to captured records than conventional intelligence estimates."
        ]
      }
    ],
    pitfalls: "Interviewers look for the observation that the maximum of a sample underestimates the population maximum, then the correction by the average gap m/k. Common mistakes are to report m (the MLE) as the answer, to use 2 times the sample mean without noting the much larger variance, or to forget the -1. Strong candidates derive E[M] with the hockey-stick identity, give the variance, note that the estimator is the UMVU based on a complete sufficient statistic, and quote a confidence bound from the exact distribution of M."
  },
  "iq:attention-sqrt-dk-scaling": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Transformers · variance of sums · softmax saturation",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind) and big tech ML screens",
    question: String.raw`In scaled dot-product attention, a query $q\in\mathbb{R}^{d_k}$ is scored against keys $k_1,\dots,k_n$ by $s_j=q^\top k_j/\tau$, and the weights are $p=\text{softmax}(s)$. Assume all components of $q$ and of every $k_j$ are independent with mean $0$ and variance $1$. (a) Compute the mean and variance of the unscaled score $q^\top k$ and say what $\tau$ makes the variance equal to $1$. (b) Explain what the softmax does to unscaled scores when $d_k$ is large, and why that hurts training through the Jacobian of the softmax. (c) Quantify both effects for $n=128$ keys and $d_k=64$ versus $d_k=512$. (d) Why not divide by $d_k$ instead of $\sqrt{d_k}$?`,
    hints: [
      "The score is a sum of $d_k$ products $q_ik_i$. Compute the mean and variance of one product using independence, then use independence across $i$.",
      String.raw`Softmax is invariant to adding a constant, so only gaps between scores matter. If the standard deviation of the scores is $\sigma$, the gap between the largest and second largest of $n$ roughly Gaussian scores is of order $\sigma/\sqrt{2\ln n}$. What does a gap of $7$ or more do to $e^{\text{gap}}$?`,
      String.raw`The softmax Jacobian is $\operatorname{diag}(p)-pp^\top$. Look at its trace, $1-\sum_ip_i^2$, when $p$ is almost one-hot.`
    ],
    solution: [
      String.raw`One product: $\mathbb{E}[q_ik_i]=\mathbb{E}[q_i]\mathbb{E}[k_i]=0$ by independence, and $\operatorname{Var}(q_ik_i)=\mathbb{E}[q_i^2k_i^2]=\mathbb{E}[q_i^2]\mathbb{E}[k_i^2]=1$. The $d_k$ products are independent, so variances add: $$\mathbb{E}[q^\top k]=0,\qquad \operatorname{Var}(q^\top k)=d_k.$$ The standard deviation is $\sqrt{d_k}$: $8$ for $d_k=64$ and about $22.6$ for $d_k=512$.`,
      String.raw`Dividing by $\tau$ divides the variance by $\tau^2$, so $\tau=\sqrt{d_k}$ gives variance exactly $1$ at initialization, whatever the head dimension. This is a statement about the scale of the logits, and it is what lets the same learning rate and initialization work across model sizes.`,
      String.raw`Saturation. Softmax only sees gaps between scores. With $n$ scores of standard deviation $\sigma$, the top score sits about $\sigma\sqrt{2\ln n}$ above the mean and the gap to the runner-up is about $\sigma/\sqrt{2\ln n}$. For $\sigma=\sqrt{d_k}$ that gap grows like $\sqrt{d_k}$, so the ratio $p_1/p_2\approx e^{\text{gap}}$ explodes and the softmax becomes nearly one-hot (hard argmax).`,
      String.raw`Gradient collapse. The Jacobian is $J=\partial p/\partial s=\operatorname{diag}(p)-pp^\top$, with $J_{ij}=p_i(\delta_{ij}-p_j)$. If $p\to e_m$ (one-hot) then every entry tends to $0$: $p_m(1-p_m)\to0$ and $p_ip_j\to0$ for the others. Quantitatively $\operatorname{tr}J=1-\sum_ip_i^2\to0$. The gradient reaching the queries and keys is $J^\top\partial L/\partial p$, so a saturated softmax blocks learning: the model cannot move probability mass because the derivative of the softmax is essentially zero.`,
      String.raw`Numbers for $n=128$ keys (4000 random queries each, Gaussian entries). Unscaled, $d_k=64$: mean largest weight $0.769$, with $15.3\%$ of rows having $p_{\max}>0.99$, and $\operatorname{tr}J=0.323$. Unscaled, $d_k=512$: mean largest weight $0.922$, $57.0\%$ of rows above $0.99$, and $\operatorname{tr}J=0.112$. After dividing by $\sqrt{d_k}$ both cases look the same: mean largest weight about $0.068$, no row above $0.99$, and $\operatorname{tr}J\approx0.980$, close to the maximum $1-1/n=0.992$.`,
      String.raw`The runner-up gap matches the extreme-value estimate: measured mean gaps were $2.76$ for $d_k=64$ and $7.86$ for $d_k=512$ (the estimate $\sigma/\sqrt{2\ln n}$ gives $2.57$ and $7.26$), versus $0.345$ after scaling for both. A gap of $7.9$ means $e^{7.9}\approx2700$ to $1$ odds between the first and second key.`,
      String.raw`(d) Dividing by $d_k$ makes the score variance $d_k/d_k^2=1/d_k$. The logits then all sit within about $1/\sqrt{d_k}$ of zero, so attention is almost uniform at initialization and the model starts by averaging all values. The Jacobian is then at its largest ($\approx\operatorname{diag}(1/n)$) but the query-key interaction carries almost no signal. The exponent $1/2$ is the unique power that preserves unit variance, and a unit-variance logit is the natural operating point between the two failure modes.`
    ],
    answer: String.raw`$\operatorname{Var}(q^\top k)=d_k$ (mean $0$), so $\tau=\sqrt{d_k}$ normalizes the logits to unit variance. Unscaled logits have standard deviation $8$ (at $d_k=64$) and $22.6$ (at $d_k=512$), which drives the softmax to a near one-hot distribution: $\operatorname{tr}J=1-\sum p_i^2$ falls from about $0.98$ to $0.32$ and $0.11$, and $57\%$ of rows are saturated at $d_k=512$. Scaling by $1/\sqrt{d_k}$ removes the dependence on $d_k$ entirely. Dividing by $d_k$ would instead flatten attention to near uniform.`,
    check: "Monte Carlo with 20,000 query-key pairs gave Var(q.k) = 64.59 for d_k = 64 and 509.7 for d_k = 512 (theory 64 and 512), and 1.009 and 0.996 after scaling. With n = 128 keys and 4000 queries: unscaled mean max weight 0.769 (d_k = 64) and 0.922 (d_k = 512), 15.3% and 57.0% of rows above 0.99, trace of the Jacobian 0.323 and 0.112; scaled: 0.068 and 0.069, 0%, 0.980 and 0.980. The mean gap between the top two scores was 2.76 and 7.86 unscaled, and 0.345 scaled.",
    followups: [
      {
        question: String.raw`Production models often apply layer normalization and learned gains to queries and keys (QK-norm). If the components of $q$ and $k$ have variances $\sigma_q^2$ and $\sigma_k^2$ instead of $1$, what is the right scale, and what does QK-norm change?`,
        answer: [
          String.raw`With independent zero-mean components, $\operatorname{Var}(q^\top k)=d_k\sigma_q^2\sigma_k^2$, so the unit-variance scale is $\tau=\sigma_q\sigma_k\sqrt{d_k}$. If trained weights make $\sigma_q\sigma_k$ grow, the logits grow with them and the attention entropy collapses even with the fixed $1/\sqrt{d_k}$ factor. This is a known source of training instability in large models.`,
          String.raw`QK-norm normalizes $q$ and $k$ to fixed norm before the dot product, so the logit becomes $\gamma\cos\theta$ with a learned scalar $\gamma$. The logit scale is then an explicit, bounded-by-$\gamma$ parameter instead of an implicit product of two weight norms, which keeps the softmax away from saturation.`
        ]
      },
      {
        question: "Show that the scale needed to keep logits at unit variance does not depend on the number of keys $n$, but the amount of saturation does. What does that imply for very long contexts?",
        answer: [
          String.raw`The variance of a single score depends only on $d_k$, as computed above. The number of keys $n$ enters only through extreme-value statistics: with unit-variance Gaussian logits the top score is about $\sqrt{2\ln n}$ above the mean. For $n=10^6$ that is $\sqrt{2\ln10^6}\approx5.3$, so the best key has weight about $e^{5.3}\approx200$ in units where a typical key has weight $\mathbb{E}[e^{s}]=e^{1/2}\approx1.65$.`,
          String.raw`The total mass of the other keys is about $1.65n=1.65\times10^6$, so the best key receives only about $10^{-4}$ of the attention. Attention becomes diluted as the context grows unless the logits grow too: to give one key half the mass you need a gap of order $\ln n\approx13.8$, far above $5.3$. This is the motivation for length-dependent temperatures, for example multiplying logits by a factor proportional to $\log n$, which some long-context models use.`
        ]
      }
    ],
    pitfalls: "Interviewers want the one-line variance calculation first, with the independence assumption stated, and then the mechanism: saturation is about gaps between scores, and the damage is a vanishing softmax Jacobian, not just a large number. A common mistake is to say that the scaling prevents overflow in exp, which is a separate numerical issue solved by subtracting the max. Another is to claim that the scaling makes the scores Gaussian or that it normalizes the gradient: it only fixes the logit variance. Strong candidates also note that the result assumes unit-variance independent components and that trained weights can break it, which is why QK-norm exists."
  },
  "iq:softmax-jacobian-cross-entropy": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Matrix calculus · softmax · cross-entropy",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind) and ML engineering screens",
    question: String.raw`Let $p=\text{softmax}(z)\in\mathbb{R}^n$ with $p_i=e^{z_i}/\sum_je^{z_j}$ and all $p_i>0$. (a) Derive the Jacobian $J=\partial p/\partial z$ and show that $J=\operatorname{diag}(p)-pp^\top$. (b) Prove that $J$ is symmetric positive semidefinite, find its null space, and state its rank. (c) For the cross-entropy loss $L=-\log p_y$ with one-hot target $e_y$, derive $\partial L/\partial z=p-e_y$ in two different ways. (d) With temperature, $p_T=\text{softmax}(z/T)$: find the gradient of the loss with respect to $z$ and describe how its size behaves as $T\to0$ and $T\to\infty$, with a numerical example for $z=(2,1,0)$ and $y=1$.`,
    hints: [
      String.raw`Differentiate $p_i=e^{z_i}/S$ with $S=\sum_je^{z_j}$ using the quotient rule. You get one term when $i=j$ and one term from the denominator for every $(i,j)$.`,
      String.raw`For positivity compute $v^\top Jv$. It simplifies to a variance of the numbers $v_i$ under the distribution $p$.`,
      String.raw`For the loss gradient, write $L=-z_y+\log\sum_je^{z_j}$ directly. For temperature, apply the chain rule through $z/T$.`
    ],
    solution: [
      String.raw`Quotient rule. For $i=j$: $\partial p_i/\partial z_i=\dfrac{e^{z_i}S-e^{z_i}e^{z_i}}{S^2}=p_i-p_i^2$. For $i\ne j$: $\partial p_i/\partial z_j=-\dfrac{e^{z_i}e^{z_j}}{S^2}=-p_ip_j$. In matrix form $$J=\operatorname{diag}(p)-pp^\top.$$ It is symmetric because $pp^\top$ and $\operatorname{diag}(p)$ are.`,
      String.raw`Positive semidefinite. For any $v$: $v^\top Jv=\sum_ip_iv_i^2-\left(\sum_ip_iv_i\right)^2=\mathbb{E}_p[v^2]-\mathbb{E}_p[v]^2=\operatorname{Var}_p(v)\ge0$. This is the variance of the random variable that takes value $v_i$ with probability $p_i$, so it is a Gram-type quantity, nonnegative.`,
      String.raw`Null space. $\operatorname{Var}_p(v)=0$ iff $v$ is constant on the support of $p$. Since every $p_i>0$ that means $v\propto\mathbf{1}$. So $\ker J=\operatorname{span}(\mathbf{1})$, which also follows from $J\mathbf{1}=p-p(p^\top\mathbf{1})=p-p=0$. The rank is $n-1$: softmax is invariant to adding a constant to all logits, so exactly one direction in logit space does nothing. All eigenvalues lie in $[0,1/2]$: $\operatorname{Var}_p(v)\le(\max v-\min v)^2/4\le2/4$ for unit $v$.`,
      String.raw`Cross-entropy gradient, way 1 (log-sum-exp). $L=-z_y+\log\sum_je^{z_j}$, so $\partial L/\partial z_k=-\delta_{ky}+e^{z_k}/S=p_k-\delta_{ky}$. Way 2 (chain rule through $J$). $\partial L/\partial p=-e_y/p_y$, so $\partial L/\partial z=J^\top(-e_y/p_y)=-(p_ye_y-p_yp)/p_y=p-e_y$. The second route shows how the factor $1/p_y$ from the log cancels the $p_y$ in the Jacobian, which is why the combined gradient never blows up even when $p_y\to0$.`,
      String.raw`Consequences. The gradient $p-e_y$ is bounded by $\sqrt2$ in norm, its entries sum to $0$ (it is orthogonal to $\mathbf{1}$, consistent with the null space), and its Jacobian with respect to $z$ is again $J$: the Hessian of the cross-entropy in logit space is $J$, so the loss is convex in the logits with smoothness constant at most $1/2$.`,
      String.raw`Temperature. With $u=z/T$ we have $\partial L/\partial z=\frac1T(p_T-e_y)$ where $p_T=\text{softmax}(z/T)$. As $T\to0$, $p_T\to e_{\arg\max}$. If the argmax is the correct class the gradient is exponentially small: it is of order $e^{-\Delta/T}/T$ with $\Delta$ the logit margin. If the argmax is wrong the gradient norm tends to $\sqrt2/T$ and blows up. As $T\to\infty$, $p_T\to\mathbf{1}/n$ and the gradient is about $(\mathbf{1}/n-e_y)/T$, decaying like $1/T$.`,
      String.raw`Numbers for $z=(2,1,0)$, correct class $1$. $T=1$: $p=(0.665,0.245,0.090)$, gradient $(-0.335,0.245,0.090)$, norm $0.424$. $T=0.5$: $p=(0.867,0.117,0.016)$, gradient $(-0.266,0.235,0.032)$, norm $0.356$. $T=2$: gradient norm $0.305$. $T=0.1$: gradient norm $6.4\times10^{-4}$ (the model is confident and right). $T=10$: gradient norm $0.078$. So the gradient size is not monotone in $T$; it vanishes at both ends for a correctly ranked example, but for a misranked example it grows as $T$ shrinks.`
    ],
    answer: String.raw`$J=\operatorname{diag}(p)-pp^\top$, symmetric positive semidefinite with $v^\top Jv=\operatorname{Var}_p(v)$, null space $\operatorname{span}(\mathbf{1})$, rank $n-1$, eigenvalues in $[0,1/2]$. The cross-entropy gradient is $\partial L/\partial z=p-e_y$. With temperature the gradient is $(p_T-e_y)/T$: it vanishes at both extremes for a correctly ranked example (exponentially as $T\to0$, like $1/T$ as $T\to\infty$), but grows like $\sqrt2/T$ as $T\to0$ if the argmax is wrong. For $z=(2,1,0)$ the gradient norm is $0.424$ at $T=1$, $0.356$ at $T=0.5$, $0.305$ at $T=2$.`,
    check: "Finite-difference check of the cross-entropy gradient for z = (2,1,0) matched p - e_y to six digits: (-0.33476, 0.24473, 0.09003). For p = (0.5, 0.3, 0.2) the Jacobian has eigenvalues 0, 0.2319, 0.3881 (sum = trace = 1 - 0.38 = 0.62 and J times the ones vector = 0). Temperature gradient norms were computed exactly: 0.4243 (T=1), 0.3564 (T=0.5), 0.3052 (T=2), 6.4e-4 (T=0.1), 0.0775 (T=10).",
    followups: [
      {
        question: "In knowledge distillation the student minimizes the cross-entropy between teacher and student softmax outputs at temperature $T$, and the loss is multiplied by $T^2$. Why $T^2$?",
        answer: [
          String.raw`The gradient with respect to the student logits is $\frac1T(p^{s}_T-p^{t}_T)$. For large $T$, a first-order expansion gives $p_T\approx\frac1n\left(1+\frac{z-\bar z}{T}\right)$ where $\bar z$ is the mean logit, so $p^s_T-p^t_T\approx\frac{1}{nT}\left[(z^s-\bar z^s)-(z^t-\bar z^t)\right]$.`,
          String.raw`The gradient is therefore about $\frac{1}{nT^2}$ times the centered logit difference: it shrinks like $T^{-2}$. Multiplying the loss by $T^2$ restores a gradient of order one so that the soft-target term keeps the same weight relative to a hard-label term when $T$ is changed. At large $T$ distillation then behaves like matching logits in mean squared error.`
        ]
      },
      {
        question: String.raw`With label smoothing $\epsilon$, the target is $y'=(1-\epsilon)e_y+\epsilon\mathbf{1}/n$. What logit gap does the optimum reach for $n=10$ and $\epsilon=0.1$, and why is that useful?`,
        answer: [
          String.raw`The gradient is $p-y'$, which vanishes exactly at $p=y'$: $p_y=1-\epsilon+\epsilon/n=0.91$ and every other class has $p=\epsilon/n=0.01$. The logit gap between the correct class and any other class is $\ln(0.91/0.01)=\ln91\approx4.51$, finite.`,
          String.raw`Without smoothing the optimum is $p_y\to1$, which needs an infinite logit gap, so logits and weights keep growing and the model becomes overconfident. With smoothing the gradient has a genuine zero at a finite margin, which acts as a regularizer and gives better-calibrated probabilities.`
        ]
      }
    ],
    pitfalls: "Interviewers expect the Jacobian from the quotient rule, a clean proof of semidefiniteness through a variance, and the observation that the null vector is the ones vector because softmax ignores a constant shift. Frequent mistakes: writing the Jacobian as diag(p) only, forgetting the off-diagonal term, or claiming that J is invertible. Strong candidates derive the cross-entropy gradient without ever forming the Jacobian (log-sum-exp) and then explain that the two routes agree because 1/p_y cancels. For temperature, the trap is to say the gradient simply shrinks with T; it has the factor 1/T in front but p_T also changes."
  },
  "iq:transformer-compute-memory-budget": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Scaling arithmetic · roofline · memory budgeting",
    where: "Typical of AI research and infrastructure interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`A dense decoder-only transformer has $N=7\times10^9$ parameters. (a) Derive the standard estimate that training costs about $6ND$ FLOPs on $D$ tokens, and say what it ignores. (b) How long does it take to train on $D=10^{12}$ tokens on 1024 GPUs, each with a dense BF16 peak of 989 TFLOP/s, at 40% model FLOPs utilization (MFU)? Give hours, GPU-hours and tokens per second. (c) Inference costs about $2N$ FLOPs per generated token. Why is single-sequence decoding nevertheless memory-bound rather than compute-bound? Use a GPU with 3.35 TB/s of memory bandwidth. (d) Compute the KV-cache size per token and per 4096-token sequence in BF16 for a configuration with 32 layers, 32 key-value heads and head dimension 128, and for the same model with 8 key-value heads (grouped-query attention). (e) How large is the attention term that $6ND$ leaves out?`,
    hints: [
      "Count multiply-adds. A weight matrix applied to one token contributes one multiply and one add per parameter in the forward pass. The backward pass needs gradients with respect to the inputs and with respect to the weights.",
      "For wall-clock time divide total FLOPs by sustained cluster FLOP/s, which is GPUs times peak times MFU. Check which peak applies: the 989 figure is the dense BF16 number, not the sparsity number.",
      "For decoding, compare FLOPs per byte moved (arithmetic intensity) with the hardware ratio of peak FLOP/s to bandwidth, the roofline ridge point. The KV cache stores one key and one value vector per token, per layer, per key-value head."
    ],
    solution: [
      String.raw`Forward pass. Almost all parameters sit in matrices, and applying a matrix to a token costs one multiply-add (2 FLOPs) per entry. So the forward pass costs about $2N$ FLOPs per token. Backward pass. For each matrix multiplication $Y=XW$ there are two more of equal size: $\partial L/\partial X=\partial L/\partial Y\,W^\top$ and $\partial L/\partial W=X^\top\,\partial L/\partial Y$. That is another $4N$ FLOPs. Total $6N$ per token, so $$C\approx6ND.$$`,
      "What it ignores: the attention score and value products, which depend on context length and not on parameter count (about $4Ldn$ FLOPs per token forward, see step 8); embedding lookups; softmax, normalization and elementwise operations; and recomputation. With full activation checkpointing the hardware executes about $8ND$ FLOPs, but MFU conventionally counts only the $6ND$ model FLOPs, so a checkpointed run reports a lower MFU for the same speed.",
      String.raw`Training FLOPs: $C=6\times7\times10^9\times10^{12}=4.2\times10^{22}$. Sustained cluster throughput: $1024\times989\times10^{12}\times0.40=4.051\times10^{17}$ FLOP/s, i.e. $395.6$ TFLOP/s per GPU. Wall-clock: $$t=\frac{4.2\times10^{22}}{4.051\times10^{17}}=1.037\times10^{5}\ \text{s}\approx28.8\ \text{hours}\approx1.2\ \text{days}.$$ At 100% MFU it would be $11.5$ hours, so MFU is the dominant uncertainty.`,
      String.raw`Derived quantities. GPU-hours: $1024\times28.8\approx29{,}500$. Throughput: $10^{12}/1.037\times10^5\approx9.65\times10^6$ tokens/s, about $9{,}400$ tokens/s per GPU. A common trap is using the 1979 TFLOP/s sparse figure, which would halve the time and is wrong for dense training.`,
      String.raw`Inference. Each generated token costs $2N=14$ GFLOP. At 989 TFLOP/s that would be $14\ \mu\text{s}$ per token. But decoding one sequence must read every weight once per token: $2N$ bytes in BF16, $14$ GB. At $3.35$ TB/s that takes $14\times10^9/3.35\times10^{12}=4.18$ ms, which is $300$ times longer, giving about $239$ tokens/s. The arithmetic intensity is $2N$ FLOPs over $2N$ bytes, i.e. $1$ FLOP per byte, against a ridge point of $989\times10^{12}/3.35\times10^{12}\approx295$ FLOP/byte. Batching raises the intensity roughly linearly with batch size, so a batch of about $300$ sequences would balance compute and bandwidth, ignoring KV-cache traffic.`,
      String.raw`KV cache. For every token, every layer stores one key and one value, each a vector of $n_{kv}d_h$ numbers: $$\text{bytes/token}=2\cdot L\cdot n_{kv}\cdot d_h\cdot b=2\cdot32\cdot32\cdot128\cdot2=524{,}288\ \text{B}=512\ \text{KiB}.$$ For a 4096-token sequence that is $2$ GiB; at 32,768 tokens it is $16$ GiB. With $n_{kv}=8$ (grouped-query attention) the cache is $128$ KiB per token, $0.5$ GiB per 4096 tokens, a factor $4$ smaller.`,
      "Why the cache matters. The weights ($14$ GB) are shared by all sequences, but the cache is per sequence. A batch of $300$ at 4096 tokens with 32 key-value heads needs $600$ GiB, which does not fit on an 80 GB GPU. This is why serving throughput is limited by memory capacity and why grouped-query attention, paged cache allocation and quantized caches exist.",
      String.raw`Attention FLOPs. Per token, at context $n$, the score computation $QK^\top$ and the weighted sum $AV$ each cost about $2dn$ FLOPs per layer, so the forward cost is $4Ldn$. With $L=32$, $d=4096$, $n=4096$ this is $2.15$ GFLOP versus $2N=14$ GFLOP, about $15\%$ extra (halved on average by causal masking if the kernel skips masked blocks). At $n=32{,}768$ it is $17.2$ GFLOP, $123\%$ of $2N$. So $6ND$ is accurate for short contexts and a clear underestimate for long-context training; the correction is roughly $n/(6d)$ relative to the parameter term.`
    ],
    answer: String.raw`Training costs about $6ND=4.2\times10^{22}$ FLOPs and takes $\approx28.8$ hours ($\approx1.2$ days, $29{,}500$ GPU-hours, $9.65$M tokens/s) on 1024 GPUs at 989 TFLOP/s and 40% MFU. Inference costs $2N=14$ GFLOP per token but a single-sequence decode is memory-bound: reading $14$ GB of weights takes $4.18$ ms at $3.35$ TB/s (about $239$ tokens/s) against $14\ \mu\text{s}$ of math. KV cache: $512$ KiB per token ($2$ GiB per 4096-token sequence) with 32 key-value heads, $128$ KiB per token ($0.5$ GiB) with 8. Attention adds about $15\%$ to the forward FLOPs at context 4096 and more at longer contexts.`,
    check: "All figures are exact arithmetic, recomputed in Python: 6ND = 4.2e22, cluster rate 4.050944e17 FLOP/s, time 103,680 s = 28.80 h, GPU-hours 29,491, tokens/s 9.645e6, ridge point 295.2 FLOP/byte, weight read time 4.179 ms, KV bytes/token 524,288 and 131,072, attention ratio 0.153 at n = 4096 and 1.227 at n = 32768. Sanity check: Llama 2 7B reportedly used 184,320 A100-hours for 2T tokens, about 92,000 A100-hours per trillion tokens; dividing by the BF16 peak ratio 989/312 = 3.17 gives about 29,000 H100-hours, matching the 29,500 computed here.",
    followups: [
      {
        question: "You need the same run to finish in 7 days. How many GPUs are required at 40% MFU, and how long does the 1024-GPU run take if MFU drops to 30%?",
        answer: [
          String.raw`GPU-hours needed at 40% MFU: $4.2\times10^{22}/(989\times10^{12}\times0.4)=1.0617\times10^8$ GPU-seconds $=29{,}491$ GPU-hours. In $168$ hours that needs $29{,}491/168=175.5$, so $176$ GPUs, assuming perfect scaling (which communication overhead breaks in practice).`,
          String.raw`At 30% MFU the time scales as $1/\text{MFU}$: $28.8\times(0.40/0.30)=38.4$ hours. MFU is where engineering effort goes: kernel fusion, overlap of communication and compute, pipeline bubbles and data-loading stalls all show up as a drop in MFU.`
        ]
      },
      {
        question: "Estimate the training memory for this model with Adam in mixed precision, and explain why the KV cache is irrelevant during training.",
        answer: [
          String.raw`A standard accounting is about $16$ bytes per parameter: BF16 weights ($2$), BF16 gradients ($2$), FP32 master weights ($4$) and two FP32 Adam moments ($8$). For $7\times10^9$ parameters this is $112$ GB, before activations, and so more than one 80 GB GPU. It is sharded across GPUs with ZeRO or FSDP.`,
          "During training the whole sequence is processed in parallel with teacher forcing, so keys and values are computed once for all positions and discarded after the backward pass. There is no incremental generation and thus nothing to cache; the memory cost is the activations kept for backpropagation, which activation checkpointing trades against the extra forward pass."
        ]
      }
    ],
    pitfalls: "Interviewers want the derivation of 6ND (2 for the forward pass, 4 for the backward pass), the correct use of dense versus sparse peak FLOPs, and a clear definition of MFU. They also look for the roofline argument: decode is memory-bound because intensity is about 1 FLOP/byte against a ridge point near 300. Common mistakes: confusing parameters with FLOPs, forgetting to multiply by 2 for bytes in BF16, forgetting that the KV cache has a factor 2 for keys and values, or dividing by the total GPU peak without MFU. Strong candidates also state what the formula ignores (attention, recomputation) and how big that error is."
  },
  "iq:chinchilla-compute-optimal-scaling": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Scaling laws · constrained optimization",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`Training compute is $C=6ND$ FLOPs for a model with $N$ parameters trained on $D$ tokens. Suppose the loss follows $L(N,D)=E+A/N^{\alpha}+B/D^{\beta}$. (a) Minimize $L$ at fixed $C$ and find how $N_{\text{opt}}$ and $D_{\text{opt}}$ scale with $C$. (b) Using the empirical rule of thumb $D_{\text{opt}}\approx20N_{\text{opt}}$, compute $N_{\text{opt}}$ and $D_{\text{opt}}$ for $C=10^{24}$ FLOPs. (c) Modern open models are trained on far more tokens than this rule suggests, for example an 8B model on 15T tokens. Explain with a calculation why that can be rational once inference cost is included.`,
    hints: [
      String.raw`Eliminate $D=C/(6N)$ and minimize over $N$, or use a Lagrange multiplier on $\ln N+\ln D=\ln(C/6)$. The two derivative terms must balance.`,
      String.raw`With $D=20N$ the compute is $6N\cdot20N=120N^2$. Solve for $N$ and check that $6ND=10^{24}$.`,
      "Lifetime compute is training compute $6ND$ plus serving compute $2N$ per generated token times the number of tokens served. Reaching a fixed loss with a smaller $N$ needs more $D$; ask when the inference saving outweighs the extra training."
    ],
    solution: [
      String.raw`Set $D=C/(6N)$ and minimize $f(N)=AN^{-\alpha}+B(C/6)^{-\beta}N^{\beta}$. The derivative is $-\alpha AN^{-\alpha-1}+\beta B(C/6)^{-\beta}N^{\beta-1}=0$. Multiplying by $N$ gives the balance condition $\alpha AN^{-\alpha}=\beta BD^{-\beta}$: at the optimum the marginal loss reduction from parameters equals the marginal reduction from data.`,
      String.raw`Substitute $D=C/(6N)$ back: $N^{\alpha+\beta}\propto C^{\beta}$, so $$N_{\text{opt}}\propto C^{\frac{\beta}{\alpha+\beta}},\qquad D_{\text{opt}}\propto C^{\frac{\alpha}{\alpha+\beta}},$$ and the two exponents sum to $1$ because $ND\propto C$. For the published fit constants $\alpha\approx0.34$ and $\beta\approx0.28$ this gives exponents $0.45$ and $0.55$; the paper's three estimation methods gave exponents between about $0.45$ and $0.5$ for parameters. The headline conclusion is that parameters and tokens should be scaled in roughly equal proportion, not parameters-first as in earlier scaling-law work.`,
      String.raw`(b) With $D=20N$: $C=6N\cdot20N=120N^2$, so $$N_{\text{opt}}=\sqrt{\frac{C}{120}}=\sqrt{\frac{10^{24}}{120}}=9.13\times10^{10},\qquad D_{\text{opt}}=20N_{\text{opt}}=1.83\times10^{12}.$$ That is about $91$ billion parameters and $1.83$ trillion tokens, and $6ND=10^{24}$ checks. Because $N,D\propto\sqrt C$, doubling the budget multiplies both by $\sqrt2$. For reference, Chinchilla itself was $70$B parameters and $1.4$T tokens, $5.9\times10^{23}$ FLOPs; Gopher used $280$B parameters on $300$B tokens ($5.0\times10^{23}$ FLOPs), a similar budget spent on a much larger and less-trained model.`,
      String.raw`(c) Chinchilla optimizes training loss per training FLOP and ignores serving. If a model will generate $D_{\text{inf}}$ tokens in its lifetime, the total is $$C_{\text{life}}=6ND+2ND_{\text{inf}},$$ since inference costs $2N$ per token. A smaller model has cheaper serving, but to reach the same loss it needs more training tokens.`,
      String.raw`To quantify, use a stylized symmetric loss $L-E=\frac c2\left[(N/N_0)^{-\alpha}+(D/D_0)^{-\alpha}\right]$ with $\alpha=0.3$, normalized so that $N_0,D_0$ is the compute-optimal point at $C=10^{24}$ ($N_0=91.3$B, $D_0=1.83$T) and $L=E+c$ there. This is an illustrative model, not the published fit. Hitting the same loss with $N=xN_0$ requires $D=yD_0$ with $y=(2-x^{-\alpha})^{-1/\alpha}$, possible only if $x>2^{-1/\alpha}=0.099$, i.e. $N>9.06$B.`,
      String.raw`Results. $x=1/2$ ($45.6$B): $D=4.39$T ($96$ tokens per parameter), training $1.20\times10^{24}$ (20% more). $x=1/3$ ($30.4$B): $D=9.5$T ($312$ tokens per parameter), training $1.74\times10^{24}$ (74% more). Training cost rises, but serving cost falls in proportion to $N$.`,
      String.raw`Lifetime optimum. If $D_{\text{inf}}=10^{13}$ tokens: the compute-optimal $91$B model has lifetime cost $1.0\times10^{24}+1.83\times10^{24}=2.83\times10^{24}$; the best choice is $x=0.47$ ($N=42.8$B, $D=4.9$T, $114$ tokens per parameter) at $2.11\times10^{24}$, $25\%$ cheaper. If $D_{\text{inf}}=10^{14}$: the reference costs $1.93\times10^{25}$ and the best choice is $x=0.26$ ($N=24.1$B, $D=17.3$T, about $717$ tokens per parameter) at $7.3\times10^{24}$, $62\%$ cheaper. The more a model is served, the smaller and more over-trained the optimum, which is how an 8B model reaches $15\text{T}/8\text{B}\approx1875$ tokens per parameter.`,
      "Caveats. The effect depends on the assumed form of $L$; real fits are noisy; data is finite, so very high tokens-per-parameter eventually needs repeated epochs, which give diminishing returns; and equal training loss does not mean equal downstream quality, since small models have less capacity for rare knowledge."
    ],
    answer: String.raw`$N_{\text{opt}}\propto C^{\beta/(\alpha+\beta)}$ and $D_{\text{opt}}\propto C^{\alpha/(\alpha+\beta)}$, both close to $C^{1/2}$. With $D=20N$: $N_{\text{opt}}=\sqrt{C/120}\approx9.1\times10^{10}$ parameters and $D_{\text{opt}}\approx1.83\times10^{12}$ tokens at $C=10^{24}$. Including serving cost, $C_{\text{life}}=6ND+2ND_{\text{inf}}$ favors smaller, longer-trained models: in the stylized model serving $10^{14}$ tokens makes a $24$B model trained on $17$T tokens $62\%$ cheaper than the compute-optimal $91$B model.`,
    check: "Exact arithmetic: sqrt(1e24/120) = 9.1287e10 and 20 times that = 1.8257e12, with 6ND = 1.0000e24; 70B x 1.4T x 6 = 5.88e23; 280B x 300B x 6 = 5.04e23. Exponent beta/(alpha+beta) = 0.28/0.62 = 0.452. The stylized-model numbers came from a numerical minimization (scipy bounded search): D_inf = 1e13 gives x = 0.469 and total 2.108e24 versus 2.826e24; D_inf = 1e14 gives x = 0.264 and total 7.33e24 versus 1.926e25.",
    followups: [
      {
        question: String.raw`Derive the exponents with a Lagrange multiplier and explain why $D_{\text{opt}}/N_{\text{opt}}$ is constant only when $\alpha=\beta$.`,
        answer: [
          String.raw`Minimize $AN^{-\alpha}+BD^{-\beta}$ subject to $\ln N+\ln D=\ln(C/6)$. Stationarity in $\ln N$ and $\ln D$ gives $\alpha AN^{-\alpha}=\lambda=\beta BD^{-\beta}$. Taking logs, $\alpha\ln N+\beta\ln D=\text{const}$, and combined with $\ln N+\ln D=\ln(C/6)$ this is a linear system with solution $\ln N=\frac{\beta}{\alpha+\beta}\ln C+\text{const}$.`,
          String.raw`Then $\ln(D/N)=\frac{\alpha-\beta}{\alpha+\beta}\ln C+\text{const}$. The ratio is independent of $C$ only if $\alpha=\beta$. With $\alpha=0.34$ and $\beta=0.28$ the ratio drifts slowly upward with compute, so "20 tokens per parameter" is an approximation near the budgets studied, not a law.`
        ]
      },
      {
        question: String.raw`At $C=10^{26}$ FLOPs what do $N_{\text{opt}}$ and $D_{\text{opt}}$ become under $D=20N$, and what practical constraint appears?`,
        answer: [
          String.raw`$N_{\text{opt}}=\sqrt{10^{26}/120}=9.13\times10^{11}$ (913B parameters) and $D_{\text{opt}}=1.83\times10^{13}$ (18.3T tokens): a factor $10$ more than at $10^{24}$ for each, since each scales like $\sqrt C$ and the budget grew $100\times$.`,
          "The practical constraint is data: high-quality deduplicated text is limited to the order of ten to a few tens of trillions of tokens, so compute-optimal scaling at this budget collides with the available data. The options are repeating data for several epochs (with diminishing returns), synthetic data, or multimodal data."
        ]
      }
    ],
    pitfalls: "Interviewers expect C = 6ND, the Lagrange or substitution step, and the closed form N = sqrt(C/120). The typical slip is to solve C = 6ND with D = 20N and forget the factor 6, or to equate 20 tokens per parameter with a law rather than a fit. For part (c) the key idea is that Chinchilla optimizes training cost only; once serving cost 2N per token enters the objective, the optimum shifts to smaller N and larger D. Strong candidates quantify this, state the model assumptions, and mention data limits and the fact that equal loss is not equal capability."
  },
  "iq:weight-initialization-variance-propagation": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Deep networks · variance propagation · initialization",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind) and ML engineering screens",
    question: String.raw`A fully connected layer computes $y=Wx$ with $W\in\mathbb{R}^{n_{out}\times n_{in}}$ having i.i.d. zero-mean entries of variance $\sigma^2$, independent of $x$. (a) Derive the weight variance that preserves the forward activation variance for a linear or tanh-like layer and the one that preserves backward gradient variance, and show how Xavier/Glorot compromises. (b) Redo the derivation for ReLU and obtain He initialization. (c) A 50-layer ReLU network of width 1024 starts with $\sigma=0.1$. What is the activation scale at the output when the input has unit second moment? Compare with He, with Xavier, and with $\sigma=0.01$. Give numbers.`,
    hints: [
      String.raw`For one output: $y_i=\sum_jW_{ij}x_j$. Use independence and $\mathbb{E}[W_{ij}]=0$ to compute $\operatorname{Var}(y_i)$ in terms of $n_{in}$, $\sigma^2$ and $\mathbb{E}[x_j^2]$.`,
      String.raw`For the backward pass, $\partial L/\partial x=W^\top\,\partial L/\partial y$, which sums over $n_{out}$ terms instead of $n_{in}$.`,
      String.raw`For ReLU, $x=\max(0,y)$ with $y$ symmetric about $0$. Compute $\mathbb{E}[x^2]$ in terms of $\mathbb{E}[y^2]$. The mean of $x$ is not zero, so use second moments.`
    ],
    solution: [
      String.raw`Forward. $y_i=\sum_{j=1}^{n_{in}}W_{ij}x_j$. Since $\mathbb{E}[W_{ij}]=0$ and $W$ is independent of $x$, $\mathbb{E}[y_i]=0$ and $$\operatorname{Var}(y_i)=\sum_j\mathbb{E}[W_{ij}^2]\mathbb{E}[x_j^2]=n_{in}\sigma^2\,\mathbb{E}[x^2].$$ (Cross terms vanish because different $W_{ij}$ are independent with zero mean.) To keep the variance constant through the layer, $n_{in}\sigma^2=1$.`,
      String.raw`Backward. Let $g=\partial L/\partial y$ and assume it is independent of $W$ with second moment $\mathbb{E}[g^2]$. Then $\partial L/\partial x_j=\sum_{i=1}^{n_{out}}W_{ij}g_i$ has variance $n_{out}\sigma^2\mathbb{E}[g^2]$, so keeping gradient variance constant needs $n_{out}\sigma^2=1$. In a layer with $n_{in}\ne n_{out}$ the two conditions conflict.`,
      String.raw`Xavier/Glorot compromises with $\sigma^2=\dfrac{2}{n_{in}+n_{out}}$, the reciprocal of the average of the two fan sizes; it equals $1/n$ in square layers. A uniform version is $U(-a,a)$ with $a=\sqrt{6/(n_{in}+n_{out})}$, since $\operatorname{Var}\,U(-a,a)=a^2/3$. The derivation assumes the activation is near-linear with zero mean around $0$, which is why it suits tanh and sigmoid-like units.`,
      String.raw`ReLU. If the pre-activation $y$ is symmetric about $0$ then $x=\max(0,y)$ is zero half the time and equals $y$ otherwise, so $\mathbb{E}[x^2]=\tfrac12\mathbb{E}[y^2]$. It matters that we use the second moment: $x$ has mean $\sigma_y/\sqrt{2\pi}\ne0$, but the formula $\operatorname{Var}(y)=n_{in}\sigma^2\mathbb{E}[x^2]$ above already uses $\mathbb{E}[x^2]$ and needs no assumption on the mean of $x$. Layer to layer: $\mathbb{E}[y_{l}^2]=\tfrac12n_{in}\sigma^2\,\mathbb{E}[y_{l-1}^2]$, and keeping this constant requires $$\sigma^2=\frac{2}{n_{in}}\qquad(\text{He initialization}).$$ Backward, the ReLU derivative is $1$ or $0$ with probability $\tfrac12$ each, giving the same factor $\tfrac12$ and the alternative $\sigma^2=2/n_{out}$; either choice keeps the overall product bounded.`,
      String.raw`Depth makes the error exponential. If each layer multiplies the second moment by $\rho=\tfrac12n\sigma^2$, after $L$ layers the second moment is $\rho^L$ and the root-mean-square (rms) activation is $\rho^{L/2}$. For width $n=1024$ and $\sigma=0.1$: $\rho=\tfrac12\cdot1024\cdot0.01=5.12$, rms factor per layer $\sqrt{5.12}=2.263$, and after $50$ layers $$2.263^{50}=5.4\times10^{17}.$$ Activations (and gradients) explode.`,
      String.raw`He: $\sigma^2=2/1024$, i.e. $\sigma=0.0442$, gives $\rho=1$ and an rms that stays at about $1$. Xavier with $\sigma^2=2/(1024+1024)=1/1024$ gives $\rho=\tfrac12$ for ReLU, so rms $=2^{-25}=3.0\times10^{-8}$ after $50$ layers: Xavier is the wrong tool for ReLU because it ignores the factor $\tfrac12$. And $\sigma=0.01$: $\rho=\tfrac12\cdot1024\cdot10^{-4}=0.0512$, rms factor $0.2263$ and $0.2263^{50}=5.4\times10^{-33}$: vanishing.`,
      String.raw`Why it matters in practice. In float16 (maximum $65{,}504$) the exploding case overflows around layer $14$, since $2.263^{14}\approx9\times10^4$. Even in float32 a $10^{17}$ scale makes the loss and its gradients meaningless, and the vanishing case gives gradients far below any learning-rate scale. Modern networks reduce sensitivity with normalization layers and residual connections, but the initialization must still be right at the start, especially for scaling the output projections of residual blocks.`
    ],
    answer: String.raw`Forward preservation needs $\sigma^2=1/n_{in}$, backward preservation needs $\sigma^2=1/n_{out}$; Xavier/Glorot uses $\sigma^2=2/(n_{in}+n_{out})$. ReLU halves the second moment, so He uses $\sigma^2=2/n_{in}$. For width $1024$ and $50$ ReLU layers the activation rms is multiplied by $\left(\sqrt{n\sigma^2/2}\right)^{50}$: $5.4\times10^{17}$ for $\sigma=0.1$ (simulated $5.2\times10^{17}$), about $1$ for He, $2^{-25}=3\times10^{-8}$ for Xavier, and $5\times10^{-33}$ for $\sigma=0.01$.`,
    check: "A direct simulation (256 samples, width 1024, 50 ReLU layers, float64) gave rms after layer 50: 5.20e17 for sigma = 0.1 (theory 5.39e17), 1.07 for He (rms 1.02 at layer 10 and 0.977 at layer 25), 2.89e-8 for Xavier (theory 2^-25 = 2.98e-8), and 5.46e-33 for sigma = 0.01 (theory 5.39e-33). With tanh, sigma = 0.1 saturated 33% of units (|x| > 0.99) after 50 layers, whereas Xavier gave an rms of 0.0997.",
    followups: [
      {
        question: "Transformers add residual connections: $x_{l+1}=x_l+f_l(x_l)$. If each branch output has variance $1$ and is independent of the stream, what happens to the variance after $L$ blocks, and what is the standard fix?",
        answer: [
          String.raw`Variances add: $\operatorname{Var}(x_L)=\operatorname{Var}(x_0)+L$ if each branch contributes unit variance, so for $L=50$ the variance is $51$ and the standard deviation is $7.1$. It grows linearly in depth, much more gently than the exponential blow-up of a plain network.`,
          String.raw`The fix, used for example in GPT-2, is to scale the weights of the output projection in each residual branch by $1/\sqrt{L}$ (or $1/\sqrt{2L}$ when attention and MLP are counted separately). Then each branch has variance $1/L$ and the total variance after $L$ blocks is $1+L\cdot\frac1L=2$, independent of depth.`
        ]
      },
      {
        question: String.raw`What happens with tanh instead of ReLU when $\sigma=0.1$ and $n=1024$, and why can gradients vanish even though activations stay bounded?`,
        answer: [
          String.raw`The pre-activation variance gain per layer is $n\sigma^2=10.24$ for small inputs, so pre-activations quickly become large and tanh saturates; in the simulation $33\%$ of units had $|x|>0.99$ after $50$ layers and the rms output was $0.85$. Forward activations are bounded by $1$, so nothing overflows.`,
          String.raw`The derivative of tanh is $1-x^2<0.02$ for $|x|>0.99$, so the backward pass multiplies gradients by near-zero factors in saturated units, and gradients vanish while activations look healthy. Xavier ($\sigma^2=1/n$) keeps units in the near-linear region, which is the setting its derivation assumes (rms $0.0997$ after $50$ layers: it shrinks slowly because $|\tanh x|<|x|$).`
        ]
      }
    ],
    pitfalls: "Interviewers want both the forward and backward conditions, the compromise that gives Xavier, and the extra factor 2 for ReLU explained by the half-wave rectification. Typical mistakes: using the variance of x rather than its second moment for ReLU, forgetting that n_in and n_out differ in the two directions, or quoting He as 1/n. The numeric demonstration is the clincher: with width 1024 and sigma 0.1 the per-layer rms gain is 2.26, so 50 layers give about 5e17. Strong candidates connect this to residual scaling and normalization layers, which change the required initialization."
  },
  "iq:adam-bias-correction-and-adamw": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Optimization · adaptive methods · weight decay",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`Adam keeps $m_t=\beta_1m_{t-1}+(1-\beta_1)g_t$ and $v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2$ with $m_0=v_0=0$, and updates $\theta_t=\theta_{t-1}-\alpha\,\hat m_t/(\sqrt{\hat v_t}+\epsilon)$ with $\hat m_t=m_t/(1-\beta_1^t)$ and $\hat v_t=v_t/(1-\beta_2^t)$. (a) Show that under a stationary gradient distribution $\mathbb{E}[m_t]=(1-\beta_1^t)\mathbb{E}[g]$, so the correction removes the initialization bias. (b) Bound the per-coordinate step $|\hat m_t|/\sqrt{\hat v_t}$ for $\beta_1=0.9$, $\beta_2=0.999$ and $\epsilon=0$, and show when Adam behaves like a sign method. (c) Explain precisely why adding an L2 penalty $\tfrac\lambda2\|\theta\|^2$ to the loss in Adam is not the same as AdamW's decoupled decay $\theta\leftarrow\theta-\alpha\lambda\theta$, and give a numerical illustration.`,
    hints: [
      String.raw`Unroll the recursion: $m_t=(1-\beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$. Then take expectations and sum the geometric series.`,
      String.raw`For the step bound use Cauchy-Schwarz on $m_t=(1-\beta_1)\sum_i\beta_1^{t-i}g_i$ against $v_t=(1-\beta_2)\sum_i\beta_2^{t-i}g_i^2$. Also look at the extreme case where the gradient is zero except at the current step.`,
      String.raw`For (c), write down what enters $m_t$ and $v_t$ when $\lambda\theta$ is added to $g_t$. The decay term then gets divided by $\sqrt{\hat v_t}$.`
    ],
    solution: [
      String.raw`Unrolling with $m_0=0$ gives $m_t=(1-\beta_1)\sum_{i=1}^{t}\beta_1^{t-i}g_i$. If $\mathbb{E}[g_i]=\mathbb{E}[g]$ for all $i$ (stationarity), $$\mathbb{E}[m_t]=(1-\beta_1)\mathbb{E}[g]\sum_{i=1}^{t}\beta_1^{t-i}=(1-\beta_1)\mathbb{E}[g]\frac{1-\beta_1^t}{1-\beta_1}=(1-\beta_1^t)\,\mathbb{E}[g].$$ Dividing by $1-\beta_1^t$ gives an unbiased estimate $\hat m_t$. The same argument with $\mathbb{E}[g^2]$ and $\beta_2$ corrects $v_t$. The bias matters most early: at $t=1$ with $\beta_1=0.9$ the raw $m_1$ is only $10\%$ of $g_1$, and $v_1$ only $0.1\%$ of $g_1^2$, which would give a first step $0.1g/\sqrt{0.001g^2}=3.16$ times too large without any correction, and $31.6$ times too large if only $m$ were corrected.`,
      String.raw`With the correction, the first step is $\hat m_1/\sqrt{\hat v_1}=g_1/|g_1|=\pm1$: the first update is exactly $\alpha\,\text{sign}(g_1)$ whatever the scale of $g_1$.`,
      String.raw`Step bound. Write $k=t-i$ for the age of a gradient. By Cauchy-Schwarz, $$|m_t|=(1-\beta_1)\Big|\sum_k\beta_1^kg_{t-k}\Big|\le(1-\beta_1)\sqrt{\sum_k\frac{\beta_1^{2k}}{\beta_2^k}}\sqrt{\sum_k\beta_2^kg_{t-k}^2}.$$ With $\gamma=\beta_1^2/\beta_2<1$ the first sum is at most $1/(1-\gamma)$ and the second is $v_t/(1-\beta_2)$, so $$\frac{|m_t|}{\sqrt{v_t}}\le\frac{1-\beta_1}{\sqrt{(1-\beta_2)(1-\gamma)}}.$$ For $\beta_1=0.9$, $\beta_2=0.999$: $\gamma=0.811$ and the bound is $3.162/0.435=7.27$. It is attained by gradients growing like $(\beta_1/\beta_2)^{t-i}$, so the true worst case is about $7.3\alpha$ (for large $t$, where the bias corrections are close to $1$).`,
      String.raw`The classical bound quoted from the Adam paper is the spike case: all earlier gradients zero and a single gradient $g$ now. Then $m=(1-\beta_1)g$ and $v=(1-\beta_2)g^2$, giving $(1-\beta_1)/\sqrt{1-\beta_2}=0.1/0.0316=3.16$, so a sudden large gradient can move a coordinate by up to about $3.2\alpha$. For ordinary stationary gradients the step is about $|\mu|/\sqrt{\mu^2+s^2}\le1$ (see below), and random heavy-tailed sequences in a test never exceeded $2.7$.`,
      String.raw`Signal-to-noise view. Let $g=\mu+s\xi$ with noise $\xi$ of unit variance. Then $\hat m\approx\mu$ and $\sqrt{\hat v}\approx\sqrt{\mu^2+s^2}$, so $$\text{step}\approx\alpha\frac{\mu}{\sqrt{\mu^2+s^2}}.$$ If $|\mu|\gg s$ this is $\alpha\,\text{sign}(\mu)$: Adam acts like sign-SGD with momentum and moves each coordinate by about $\alpha$ per step regardless of gradient scale. If $|\mu|\ll s$ the mean part shrinks to $\alpha\mu/s$ and the noise in $\hat m$ has standard deviation $\sqrt{(1-\beta_1)/(1+\beta_1)}=0.229$ in units of $s$, so the update is dominated by noise and the drift is small. The method is invariant to rescaling $g\to cg$ (apart from $\epsilon$).`,
      String.raw`(c) L2 in Adam. Adding $\tfrac\lambda2\|\theta\|^2$ changes the gradient to $g_t+\lambda\theta_t$, which then passes through both moment estimates. The decay contribution to the update is $\alpha\lambda\theta_t/\sqrt{\hat v_t}$, dividing by the coordinate's gradient scale. Coordinates with large, noisy gradients ($\sqrt{\hat v}$ large) are barely decayed; coordinates with tiny gradients are decayed strongly, up to a full sign-like step of size $\alpha$ when $\lambda|\theta|$ dominates the gradient. The regularizer is no longer $\tfrac\lambda2\|\theta\|^2$ in effect, and its strength depends on the gradient history.`,
      String.raw`AdamW decouples: $\theta_t=\theta_{t-1}-\alpha\,\hat m_t/(\sqrt{\hat v_t}+\epsilon)-\alpha\lambda\theta_{t-1}$. The decay is multiplicative and uniform: every weight shrinks by the same factor $1-\alpha\lambda$ per step, independent of gradient statistics. With pure decay over $T$ steps, $\theta_T\approx\theta_0e^{-\alpha\lambda T}$.`,
      String.raw`Numerical illustration. Three groups of 2000 coordinates all start at $\theta=1$ and receive zero-mean noise gradients with scales $s=0.01$, $1$, $100$; $\lambda=0.1$, $\alpha=10^{-3}$, $T=5000$. AdamW: all three groups end at $0.607$, equal to $e^{-\alpha\lambda T}=e^{-0.5}=0.6065$. Adam with L2: the groups end at $4\times10^{-5}$, $0.605$ and $0.994$. The effective decay rate under L2 is about $\alpha\lambda/s$, which equals AdamW's only when $s\approx1$ and is $100$ times weaker at $s=100$ ($e^{-0.005}=0.995$). For $s=0.01$ the penalty gradient $\lambda\theta=0.1$ dominates the noise, the step is nearly $\alpha\,\text{sign}(\theta)$, and the weight reaches zero after about $1000$ steps.`
    ],
    answer: String.raw`(a) $\mathbb{E}[m_t]=(1-\beta_1)\mathbb{E}[g]\sum_{i\le t}\beta_1^{t-i}=(1-\beta_1^t)\mathbb{E}[g]$, so $\hat m_t=m_t/(1-\beta_1^t)$ is unbiased; the first step is exactly $\alpha\,\text{sign}(g_1)$. (b) $|\hat m_t|/\sqrt{\hat v_t}\le(1-\beta_1)/\sqrt{(1-\beta_2)(1-\beta_1^2/\beta_2)}\approx7.3$ for the default betas, the single-spike case gives $3.16$, and for noisy gradients the step is about $\alpha\mu/\sqrt{\mu^2+s^2}$, sign-like when the signal dominates the noise. (c) L2 puts $\lambda\theta$ into the moments and divides it by $\sqrt{\hat v}$, so decay strength varies with gradient scale; AdamW applies the uniform shrink $1-\alpha\lambda$ outside the adaptive step. In the simulation AdamW gave $0.607$ for all scales while L2 gave $4\times10^{-5}$, $0.605$ and $0.994$.`,
    check: "Simulated E[m_t] with mean gradient 0.5 and unit noise over 200,000 runs: 0.0503, 0.0955, 0.2051, 0.3258 at t = 1, 2, 5, 10 versus theory 0.05, 0.095, 0.2048, 0.3257. The worst-case sequence g_i proportional to (beta1/beta2)^(t-i) gave 7.09 at t = 3000 (bound 7.27 times the correction factor 0.975); a spike gave exactly 3.162; random heavy-tailed sequences gave at most 2.61. For mu = 1, s = 0.1 the long-run mean step was 0.9947 versus the predicted 0.9950, and the rms step in a noise-dominated run was 0.229 (predicted 0.229). The AdamW versus L2 experiment is described in the solution (T = 5000, 2000 coordinates per group).",
    followups: [
      {
        question: String.raw`What does $\epsilon$ do, and what is the step size when the gradient is constant at $10^{-9}$ and $\epsilon=10^{-8}$?`,
        answer: [
          String.raw`$\epsilon$ regularizes the denominator and sets the scale below which Adam stops being scale-invariant. With a constant gradient $g=10^{-9}$ we get $\hat m=g$ and $\sqrt{\hat v}=|g|$, so the step is $\alpha\cdot10^{-9}/(10^{-9}+10^{-8})=\alpha/11=0.091\alpha$ instead of $\alpha$.`,
          String.raw`So for tiny gradients $\epsilon$ turns Adam into SGD with learning rate $\alpha/\epsilon$. This matters in low-precision training, where gradient scales can be tiny and a value like $10^{-8}$ can silently change the optimizer's behavior.`
        ]
      },
      {
        question: "Why does loss scaling (multiplying the loss by a constant $S$ in float16 training) not change Adam's updates, but does change SGD with L2 penalty or Adam with L2?",
        answer: [
          String.raw`Multiplying the loss by $S$ multiplies the gradient by $S$. Adam's update is invariant to $g\to Sg$: $\hat m\to S\hat m$ and $\sqrt{\hat v}\to S\sqrt{\hat v}$, so the ratio is unchanged (up to $\epsilon$). The scaled gradient must be unscaled before any term that is not scaled, such as the explicit penalty gradient $\lambda\theta$, otherwise the balance between data loss and penalty is changed by $S$.`,
          "With the penalty inside the loss, scaling multiplies both the data gradient and the penalty gradient by $S$, which is consistent. With decoupled decay the decay is applied to the weights directly and never touches the gradient, so there is no interaction at all, another practical advantage of AdamW."
        ]
      }
    ],
    pitfalls: "Interviewers want the geometric-series derivation of E[m_t], an honest bound on the step size (the often-quoted 3.16 is the spike case, the Cauchy-Schwarz bound is larger), and the signal-to-noise explanation of why Adam is sign-like. The central point for AdamW is that L2 inside Adam is rescaled by 1/sqrt(v), so it is not weight decay: weights with large gradients are barely regularized. Common mistakes: claiming that the first step is small without bias correction when in fact it is wrongly large for the mismatched case, saying that AdamW and L2 coincide for SGD (they do, up to a rescaling of lambda, but not for Adam), and forgetting that beta2 = 0.999 gives a time constant of 1000 steps."
  },
  "iq:kl-divergence-gaussians-rlhf": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Information theory · variational inference · RLHF",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`(a) Derive $\operatorname{KL}(\mathcal{N}(\mu_1,\sigma_1^2)\,\|\,\mathcal{N}(\mu_2,\sigma_2^2))$ in closed form. (b) Compute $\operatorname{KL}(\mathcal{N}(0,1)\,\|\,\mathcal{N}(1,4))$ and the reverse $\operatorname{KL}(\mathcal{N}(1,4)\,\|\,\mathcal{N}(0,1))$, where the second argument lists mean and variance. (c) A target $p=\tfrac12\mathcal{N}(-3,1)+\tfrac12\mathcal{N}(3,1)$ is approximated by one Gaussian $q$. Compare the minimizers of $\operatorname{KL}(p\|q)$ and $\operatorname{KL}(q\|p)$ and explain mode-covering versus mode-seeking. (d) In RLHF one maximizes $\mathbb{E}_{y\sim\pi}[r(y)]-\beta\operatorname{KL}(\pi\|\pi_{\text{ref}})$. Find the optimal policy and its value, and evaluate it for $\pi_{\text{ref}}=(0.5,0.3,0.2)$, $r=(0,1,2)$, $\beta=1$.`,
    hints: [
      String.raw`$\operatorname{KL}(q\|p)=\mathbb{E}_q[\ln q-\ln p]$. Write both log-densities and take the expectation under $q$ using $\mathbb{E}_q[(x-\mu_1)^2]=\sigma_1^2$.`,
      String.raw`For $\operatorname{KL}(p\|q)$ with $q$ Gaussian, only $-\mathbb{E}_p[\ln q]$ depends on $q$. That is a maximum-likelihood problem, which is solved by moment matching.`,
      String.raw`For (d), define $\pi^*(y)=\pi_{\text{ref}}(y)e^{r(y)/\beta}/Z$ with $Z$ the normalizer, express $\ln(\pi/\pi_{\text{ref}})$ through $\ln(\pi/\pi^*)$, and show that the objective equals $\beta\ln Z-\beta\operatorname{KL}(\pi\|\pi^*)$.`
    ],
    solution: [
      String.raw`(a) $\ln q(x)-\ln p(x)=\ln\dfrac{\sigma_2}{\sigma_1}-\dfrac{(x-\mu_1)^2}{2\sigma_1^2}+\dfrac{(x-\mu_2)^2}{2\sigma_2^2}$. Under $q$: $\mathbb{E}_q[(x-\mu_1)^2]=\sigma_1^2$ and $\mathbb{E}_q[(x-\mu_2)^2]=\sigma_1^2+(\mu_1-\mu_2)^2$. Therefore $$\operatorname{KL}=\ln\frac{\sigma_2}{\sigma_1}+\frac{\sigma_1^2+(\mu_1-\mu_2)^2}{2\sigma_2^2}-\frac12.$$ It is $\ge0$ with equality iff the two Gaussians coincide, and not symmetric in general.`,
      String.raw`(b) Variance $4$ means $\sigma=2$. Forward: $\operatorname{KL}(\mathcal{N}(0,1)\|\mathcal{N}(1,4))=\ln2+\dfrac{1+1}{8}-\dfrac12=0.6931+0.25-0.5=0.4431$. Reverse: $\operatorname{KL}(\mathcal{N}(1,4)\|\mathcal{N}(0,1))=\ln\tfrac12+\dfrac{4+1}{2}-\dfrac12=-0.6931+2.5-0.5=1.3069$. The reverse is three times larger: a wide $q$ placed over a narrow $p$ puts mass where $p$ has almost none, and $\ln(q/p)$ is huge there; in the forward direction the narrow distribution is mostly inside the wide one, where the log-ratio is moderate.`,
      String.raw`(c) Forward KL $\operatorname{KL}(p\|q)=-H(p)-\mathbb{E}_p[\ln q]$. Minimizing over a Gaussian $q$ is maximum likelihood on samples from $p$, so $q$ matches the mean and variance of $p$: $\mu=0$ and $\sigma^2=1+9=10$ ($\sigma=3.162$). It covers both modes and puts its peak in the valley between them where $p$ is nearly zero. The optimal forward KL is $0.462$.`,
      String.raw`Reverse KL $\operatorname{KL}(q\|p)=\mathbb{E}_q[\ln q-\ln p]$ is very costly wherever $q>0$ but $p\approx0$, so $q$ must avoid the valley. Numerical minimization gives $\mu=2.98$, $\sigma=1.02$: one mode captured almost exactly, the other ignored. The KL is $0.689\approx\ln2=0.693$, which is the cost of ignoring a mode of weight $\tfrac12$. There are two symmetric optima; which one is reached depends on initialization. Cross-evaluating: the reverse-KL fit has forward KL $7.86$ (it assigns almost nothing to the left mode), while the forward-KL fit has reverse KL $0.938$.`,
      String.raw`Rule of thumb: forward KL (expectation under $p$) is mode-covering and rewards mass wherever $p$ has mass; reverse KL (expectation under $q$) is mode-seeking and zero-forcing, so it never places mass where $p$ is small. Variational inference minimizes the reverse KL $\operatorname{KL}(q\|p(z|x))$ and therefore tends to underestimate posterior variance; maximum likelihood minimizes the forward KL.`,
      String.raw`(d) Let $\pi^*(y)=\pi_{\text{ref}}(y)e^{r(y)/\beta}/Z$ with $Z=\sum_y\pi_{\text{ref}}(y)e^{r(y)/\beta}$. Then $\ln\frac{\pi}{\pi_{\text{ref}}}=\ln\frac{\pi}{\pi^*}+\frac{r}{\beta}-\ln Z$, so $$\mathbb{E}_\pi[r]-\beta\operatorname{KL}(\pi\|\pi_{\text{ref}})=\beta\ln Z-\beta\operatorname{KL}(\pi\|\pi^*).$$ The maximum is $\beta\ln Z$ and is attained uniquely at $\pi=\pi^*$, because $\operatorname{KL}\ge0$ with equality iff the arguments agree.`,
      String.raw`Numbers. $Z=0.5+0.3e+0.2e^2=0.5+0.8155+1.4778=2.7933$, so $\ln Z=1.0272$. The optimal policy is $\pi^*=(0.179,\,0.292,\,0.529)$, with $\mathbb{E}[r]=1.350$ and $\operatorname{KL}(\pi^*\|\pi_{\text{ref}})=0.323$, so the objective is $1.350-0.323=1.027=\ln Z$ (the reference policy itself scores $0.7$). Varying $\beta$: $\beta=0.1$ gives $\pi^*\approx(0,\,7\times10^{-5},\,0.9999)$ with KL $1.609=\ln5$, i.e. $-\ln\pi_{\text{ref}}(\text{best})$; $\beta=5$ gives KL $0.013$ and $\mathbb{E}[r]=0.83$. The coefficient $\beta$ interpolates between unrestricted reward maximization and staying at $\pi_{\text{ref}}$.`
    ],
    answer: String.raw`$\operatorname{KL}=\ln\frac{\sigma_2}{\sigma_1}+\frac{\sigma_1^2+(\mu_1-\mu_2)^2}{2\sigma_2^2}-\frac12$. $\operatorname{KL}(\mathcal{N}(0,1)\|\mathcal{N}(1,4))=0.4431$ and the reverse is $1.3069$. For a bimodal target, forward KL moment-matches ($\mu=0$, $\sigma^2=10$, mode-covering) and reverse KL locks onto one mode ($\mu\approx3$, $\sigma\approx1$, KL $\approx\ln2$, mode-seeking). The KL-regularized RLHF objective is maximized by $\pi^*\propto\pi_{\text{ref}}e^{r/\beta}$ with value $\beta\ln Z$; in the example $\pi^*=(0.179,0.292,0.529)$, KL $=0.323$ and value $1.027$.`,
    check: "Closed forms matched numerical integration (scipy quad): 0.44314718 and 1.30685282. A 10^6-sample average of ln(q/p) under q = N(0,1) gave 0.4430. For the bimodal mixture a Nelder-Mead minimization of the reverse KL converged to mu = 2.984, sigma = 1.023 with KL 0.6888 (ln 2 = 0.6931); the forward KL at mu = 0, sigma = sqrt(10) is 0.4620. The RLHF example was computed exactly: Z = 2.7933, objective of pi* equals ln Z = 1.02722 to 6 digits.",
    followups: [
      {
        question: String.raw`In RLHF implementations the KL term is estimated per token from samples of $\pi$. Why is $k_1=\ln(\pi/\pi_{\text{ref}})$ unbiased but noisy, and how does $k_3=(\rho-1)-\ln\rho$ with $\rho=\pi_{\text{ref}}/\pi$ help?`,
        answer: [
          String.raw`$k_1$ is unbiased because $\mathbb{E}_\pi[\ln(\pi/\pi_{\text{ref}})]=\operatorname{KL}(\pi\|\pi_{\text{ref}})$ by definition, but a single sample can be negative even though the KL is not, which makes it high-variance. In the Gaussian example with $q=\mathcal{N}(0,1)$ and $p=\mathcal{N}(1,4)$ the average of $k_1$ over $10^6$ samples was $0.4430$ with per-sample standard deviation $0.59$.`,
          String.raw`For $k_3$ note $\mathbb{E}_\pi[\rho]=\sum_y\pi\frac{\pi_{\text{ref}}}{\pi}=1$, so $\mathbb{E}[\rho-1]=0$ and $\mathbb{E}[-\ln\rho]=\operatorname{KL}$: the estimator $k_3$ is unbiased. It is also nonnegative because $\rho-1\ge\ln\rho$ for all $\rho>0$, so it does not have the sign noise of $k_1$. Its variance can still be large when $\rho$ is heavy-tailed.`
        ]
      },
      {
        question: String.raw`Why is $\operatorname{KL}(\pi\|\pi_{\text{ref}})$ (rather than the forward direction) used, and what happens if $\pi_{\text{ref}}(y)=0$ for some $y$ with $\pi(y)>0$?`,
        answer: [
          String.raw`The reverse direction is an expectation under the current policy $\pi$, which is what we can sample, and its optimum has the clean closed form $\pi^*\propto\pi_{\text{ref}}e^{r/\beta}$. It also penalizes the policy for putting mass where the reference has almost none.`,
          String.raw`If $\pi_{\text{ref}}(y)=0$ while $\pi(y)>0$ the term $\pi(y)\ln(\pi(y)/\pi_{\text{ref}}(y))$ is infinite, so the penalty forbids any support outside the reference's support, and the optimal $\pi^*\propto\pi_{\text{ref}}e^{r/\beta}$ has exactly the support of $\pi_{\text{ref}}$ however large the reward. As $\beta\to0$ it concentrates on the best output within that support, with KL tending to $-\ln\pi_{\text{ref}}(\text{best})$.`
        ]
      }
    ],
    pitfalls: "Interviewers want the closed form derived from the definition, correct handling of variance versus standard deviation in the N(1,4) notation, and a genuine explanation of the asymmetry, not just the slogans. For mode seeking, candidates should say which expectation is under which distribution. In the RLHF part the key step is completing the square into beta ln Z minus beta KL(pi || pi*). Common mistakes: using the variance 4 as if it were sigma, mixing up the direction of the KL in the two Gaussian cases, claiming KL is a metric, or saying that reverse KL covers all modes."
  },
  "iq:elbo-and-reparameterization-trick": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Variational inference · gradient estimators",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`A latent variable model has joint $p(x,z)=p(x|z)p(z)$ and an approximate posterior $q(z|x)$. (a) Prove $\log p(x)=\operatorname{ELBO}(q)+\operatorname{KL}(q(z|x)\|p(z|x))$, where $\operatorname{ELBO}=\mathbb{E}_q[\log p(x,z)-\log q(z|x)]$, and rewrite the ELBO as reconstruction minus a KL to the prior. (b) For $q=\mathcal{N}(\mu,\operatorname{diag}\sigma^2)$ and $p(z)=\mathcal{N}(0,I)$ derive the KL term in closed form. (c) To train, we need $\nabla_\phi\mathbb{E}_{q_\phi}[f(z)]$. Derive the score-function estimator and the reparameterized estimator $z=\mu+\sigma\epsilon$. (d) For $f(z)=z^2$ and $q=\mathcal{N}(1,1)$ compute the exact variance of the single-sample estimator of $\partial/\partial\mu$ for both methods.`,
    hints: [
      String.raw`Start from $\log p(x)=\log p(x,z)-\log p(z|x)$, valid for every $z$, then average over $z\sim q$ and add and subtract $\log q(z|x)$.`,
      String.raw`For the Gaussian KL use $\operatorname{KL}=\mathbb{E}_q[\log q-\log p]$ coordinate by coordinate, or specialize the univariate Gaussian KL formula with $\mu_2=0$, $\sigma_2=1$.`,
      String.raw`In (d) set $z=1+\epsilon$ with $\epsilon\sim\mathcal{N}(0,1)$. The score estimator is $f(z)\,\partial_\mu\log q(z)=z^2\epsilon$. You will need $\mathbb{E}[\epsilon^2]=1$, $\mathbb{E}[\epsilon^4]=3$, $\mathbb{E}[\epsilon^6]=15$.`
    ],
    solution: [
      String.raw`(a) Bayes gives $p(x,z)=p(z|x)p(x)$, so $\log p(x)=\log p(x,z)-\log p(z|x)$ for every $z$. Take the expectation under $q(z|x)$ (the left side does not depend on $z$) and insert $\pm\log q$: $$\log p(x)=\underbrace{\mathbb{E}_q\big[\log p(x,z)-\log q(z|x)\big]}_{\operatorname{ELBO}}+\underbrace{\mathbb{E}_q\big[\log q(z|x)-\log p(z|x)\big]}_{\operatorname{KL}(q\|p(z|x))}.$$ Since the KL is nonnegative, $\operatorname{ELBO}\le\log p(x)$, with equality iff $q$ is the true posterior. The gap is exactly the KL, so maximizing the ELBO over $q$ is the same as minimizing the KL to the posterior, and also pushes up the evidence.`,
      String.raw`Using $p(x,z)=p(x|z)p(z)$: $$\operatorname{ELBO}=\mathbb{E}_q[\log p(x|z)]-\operatorname{KL}(q(z|x)\|p(z)),$$ a reconstruction term and a regularizer pulling $q$ toward the prior. Neither term needs the intractable posterior.`,
      String.raw`(b) The KL of a diagonal Gaussian to the standard normal splits over coordinates. Using the univariate formula with $\mu_2=0$, $\sigma_2=1$: $\ln\frac1{\sigma_j}+\frac{\sigma_j^2+\mu_j^2}{2}-\frac12$, hence $$\operatorname{KL}=\frac12\sum_{j}\left(\mu_j^2+\sigma_j^2-\ln\sigma_j^2-1\right).$$ Example: coordinates $(\mu,\sigma^2)=(0.5,0.25)$ and $(-1,2)$ give $\tfrac12(0.25+0.25+1.386-1)=0.4431$ and $\tfrac12(1+2-0.693-1)=0.6534$, total $1.0966$. Because this term is exact, only the reconstruction term needs sampling.`,
      String.raw`(c) Score function (REINFORCE) estimator. $\nabla_\phi\int q_\phi f\,dz=\int f\,\nabla_\phi q_\phi\,dz=\mathbb{E}_q[f(z)\nabla_\phi\log q_\phi(z)]$, which needs only that $q$ is differentiable in $\phi$; $f$ can be a black box and $z$ can be discrete. Reparameterization writes $z=g_\phi(\epsilon)=\mu+\sigma\epsilon$ with $\epsilon\sim\mathcal{N}(0,I)$ independent of $\phi$, so $\mathbb{E}_q[f(z)]=\mathbb{E}_\epsilon[f(g_\phi(\epsilon))]$ and $$\nabla_\phi\mathbb{E}_q[f]=\mathbb{E}_\epsilon\big[f'(g_\phi(\epsilon))\,\nabla_\phi g_\phi(\epsilon)\big],$$ the pathwise gradient. It requires a differentiable $f$ and a reparameterizable $q$.`,
      String.raw`(d) With $f(z)=z^2$, $\mathbb{E}[z^2]=\mu^2+\sigma^2$, so the true $\partial_\mu=2\mu=2$. Reparameterized: the sample is $2z=2+2\epsilon$ with mean $2$ and variance $4\operatorname{Var}(\epsilon)=4$. Score: $\partial_\mu\ln q=(z-\mu)/\sigma^2=\epsilon$, so the sample is $z^2\epsilon=(1+\epsilon)^2\epsilon$. Its second moment is $\mathbb{E}[(1+\epsilon)^4\epsilon^2]=\mathbb{E}[\epsilon^2+4\epsilon^3+6\epsilon^4+4\epsilon^5+\epsilon^6]$. The odd moments vanish, leaving $1+6\cdot3+15=34$. The variance is $34-2^2=30$. The ratio of variances is $30/4=7.5$ in favor of reparameterization.`,
      String.raw`Check on the other parameter: $\partial_\sigma\mathbb{E}[z^2]=2\sigma=2$. The reparameterized sample $2z\epsilon=2\epsilon+2\epsilon^2$ has variance $4+8=12$ (exact), while the score sample $f(z)(\epsilon^2-1)/\sigma$ had a measured variance of $136$. A constant baseline equal to the mean of $f$ reduces the score variance for $\mu$ from $30$ to about $18$, still far above $4$.`,
      String.raw`Why pathwise is better. The score estimator multiplies the value $f(z)$ by a zero-mean noise term $\partial\ln q$, so even if $f$ is constant it has variance: for $f\equiv c$ the true gradient is $0$ but the score sample $c\epsilon/\sigma$ has variance $c^2/\sigma^2$. The pathwise estimator sees only the derivative $f'$, which is exactly $0$ for constants, and in general uses first-order information about how $f$ changes along the path. The price is the need for a differentiable $f$ and a continuous reparameterizable $q$; for discrete latent variables one must use REINFORCE with baselines or a relaxation such as Gumbel-softmax (biased).`
    ],
    answer: String.raw`$\log p(x)=\operatorname{ELBO}+\operatorname{KL}(q\|p(z|x))$ with $\operatorname{ELBO}=\mathbb{E}_q[\log p(x|z)]-\operatorname{KL}(q\|p(z))$. For diagonal Gaussians $\operatorname{KL}(q\|\mathcal{N}(0,I))=\tfrac12\sum_j(\mu_j^2+\sigma_j^2-\ln\sigma_j^2-1)$. Both estimators of $\nabla_\mu\mathbb{E}[z^2]$ at $\mu=\sigma=1$ are unbiased (true value $2$), but the score-function estimator has variance $30$ and the reparameterized one has variance $4$, a $7.5\times$ reduction (for $\partial_\sigma$: about $136$ versus $12$).`,
    check: "With 4 million samples: score estimator mean 1.997 and variance 29.96 (exact 30); reparameterized mean 1.999 and variance 3.996 (exact 4). For d/d sigma: score 1.994 with variance 136.3, reparameterized 1.997 with variance 11.98 (exact 12). The VAE KL for the two-coordinate example was 1.0966 in closed form and 1.0962 by 2 million-sample Monte Carlo. ELBO identity check on a conjugate model (z ~ N(0,1), x|z ~ N(z,1), x = 1.3, q = N(0.4, 0.8^2)): log p(x) = -1.6880; Monte Carlo ELBO = -1.7664 plus exact KL to the posterior N(0.65, 0.5) = 0.0791 gives -1.6873.",
    followups: [
      {
        question: String.raw`Write the KL term for a full-covariance Gaussian $q=\mathcal{N}(\mu,\Sigma)$ against $\mathcal{N}(0,I)$ in $d$ dimensions, and say what $\mu$ and $\Sigma$ contribute.`,
        answer: [
          String.raw`$\operatorname{KL}=\tfrac12\left[\operatorname{tr}\Sigma+\mu^\top\mu-d-\ln\det\Sigma\right]$. In the diagonal case this reduces to the sum above, since $\operatorname{tr}\Sigma=\sum\sigma_j^2$ and $\ln\det\Sigma=\sum\ln\sigma_j^2$.`,
          String.raw`The mean term $\tfrac12\|\mu\|^2$ pulls the posterior toward the origin. The covariance term $\tfrac12(\operatorname{tr}\Sigma-d-\ln\det\Sigma)=\tfrac12\sum_i(\lambda_i-1-\ln\lambda_i)$ over the eigenvalues $\lambda_i$ of $\Sigma$ is minimized (equal to $0$) at $\lambda_i=1$ and penalizes both collapse ($\lambda\to0$, the log term grows) and blow-up.`
        ]
      },
      {
        question: "What is posterior collapse, and how do the two ELBO terms explain it?",
        answer: [
          "If the decoder $p(x|z)$ is powerful enough to model $x$ without using $z$ (for example an autoregressive decoder), the optimum can set $q(z|x)=p(z)$, making the KL term zero and the latent variable carry no information: the posterior collapses to the prior.",
          String.raw`The ELBO's reconstruction gain from using $z$ must exceed the KL cost of encoding information in $z$; each nat of information in $z$ costs a nat of KL. Remedies include KL annealing (a weight growing from $0$ to $1$), free bits (no penalty below a threshold per dimension) and weakening the decoder; a weight $\beta>1$ (the beta-VAE) trades reconstruction for more regularized, disentangled latents.`
        ]
      }
    ],
    pitfalls: "Interviewers expect the one-line proof from Bayes' rule, followed by the two readings of the ELBO (evidence gap and reconstruction minus KL). For the estimators they want the log-derivative trick and the pathwise formula, and a real argument for variance: the score estimator is blind to the structure of f. Common mistakes: forgetting that reparameterization needs the noise independent of the parameters, differentiating the sampling step as if z were a constant, claiming the reparameterized estimator is always lower variance (it is not guaranteed, for example when f is highly oscillatory), and writing the Gaussian KL with sigma instead of sigma squared."
  },
  "iq:policy-gradient-baseline-variance": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Reinforcement learning · policy gradients · variance reduction",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`A stochastic policy $\pi_\theta(a|s)$ generates trajectories $\tau=(s_0,a_0,r_0,s_1,\dots)$ with return $R(\tau)$, and $J(\theta)=\mathbb{E}_{\tau\sim p_\theta}[R(\tau)]$. (a) Derive $\nabla_\theta J=\mathbb{E}[R(\tau)\sum_t\nabla_\theta\log\pi_\theta(a_t|s_t)]$ using the log-derivative trick, and explain why the environment dynamics drop out. (b) Prove that subtracting any baseline $b(s_t)$ from the return multiplying $\nabla_\theta\log\pi_\theta(a_t|s_t)$ leaves the gradient unbiased, and explain why $b$ must not depend on $a_t$. (c) A one-step Bernoulli bandit has $\pi_\theta(a=1)=p=\sigma(\theta)=0.8$ and deterministic rewards $r(1)=11$, $r(0)=10$. Compute the exact variance of the single-sample gradient estimator with no baseline, with $b=\mathbb{E}[r]$, and with the variance-optimal constant baseline.`,
    hints: [
      String.raw`Use $\nabla p=p\,\nabla\log p$ to turn the gradient of a sum of probabilities into an expectation. Then factor the trajectory probability into policy terms and dynamics terms.`,
      String.raw`For the baseline: condition on the state, then sum $b(s)\nabla\pi(a|s)$ over actions. What is $\sum_a\pi(a|s)$?`,
      String.raw`For the Bernoulli policy, $\nabla_\theta\log\pi(a)=a-p$. List the two possible samples of $(r-b)(a-p)$ and their probabilities.`
    ],
    solution: [
      String.raw`(a) $J=\sum_\tau p_\theta(\tau)R(\tau)$ and $\nabla_\theta J=\sum_\tau R\,\nabla_\theta p_\theta=\sum_\tau p_\theta R\,\nabla_\theta\log p_\theta=\mathbb{E}[R\,\nabla_\theta\log p_\theta(\tau)]$, using $\nabla p=p\nabla\log p$ (valid where $p>0$, and it needs no differentiability of $R$ or of the environment). The trajectory probability is $p_\theta(\tau)=\rho(s_0)\prod_t\pi_\theta(a_t|s_t)P(s_{t+1}|s_t,a_t)$, so $\log p_\theta=\text{const}+\sum_t\log\pi_\theta(a_t|s_t)$, where the constant collects the initial-state and transition terms. These do not depend on $\theta$, so they vanish under $\nabla_\theta$: $$\nabla_\theta J=\mathbb{E}\Big[R(\tau)\sum_t\nabla_\theta\log\pi_\theta(a_t|s_t)\Big].$$ The gradient can be estimated without a model of the environment.`,
      String.raw`Causality. The reward $r_{t'}$ with $t'<t$ is determined before $a_t$ is chosen, so $\mathbb{E}[r_{t'}\nabla\log\pi(a_t|s_t)]=0$ by the same argument as in step 3. Dropping those terms gives the lower-variance reward-to-go form $\nabla J=\mathbb{E}\big[\sum_t\nabla\log\pi(a_t|s_t)\sum_{t'\ge t}r_{t'}\big]$.`,
      String.raw`(b) Fix a time $t$ and condition on the history up to and including $s_t$. Let $b=b(s_t)$ be any function of that history. Then $$\mathbb{E}_{a\sim\pi(\cdot|s)}\big[b(s)\nabla\log\pi(a|s)\big]=b(s)\sum_a\pi(a|s)\frac{\nabla\pi(a|s)}{\pi(a|s)}=b(s)\nabla\sum_a\pi(a|s)=b(s)\nabla1=0.$$ By the tower property the baseline term has zero expectation, so $\mathbb{E}[(G_t-b(s_t))\nabla\log\pi(a_t|s_t)]=\mathbb{E}[G_t\nabla\log\pi(a_t|s_t)]$. For continuous actions the sum is an integral and the same steps hold.`,
      String.raw`Why $b$ cannot depend on $a_t$: then $b$ cannot be pulled out of the sum over actions, and $\sum_ab(s,a)\nabla\pi(a|s)\ne0$ in general. In the bandit, take $b(a)=r(a)$: the estimator $(r-b)(a-p)$ is identically $0$, which has mean $0$, not the true gradient $0.16$. The estimator is badly biased.`,
      String.raw`(c) Setup. With $p=\sigma(\theta)$, $\log\pi(a)=a\ln p+(1-a)\ln(1-p)$ and $dp/d\theta=p(1-p)$, so $\nabla_\theta\log\pi(a)=a-p$. The true gradient is $J=pr_1+(1-p)r_0$, so $J'=p(1-p)(r_1-r_0)=0.8\cdot0.2\cdot1=0.16$.`,
      String.raw`No baseline: the sample is $g=r(a)(a-p)$. With $a=1$ (probability $0.8$): $11\cdot0.2=2.2$. With $a=0$ (probability $0.2$): $10\cdot(-0.8)=-8$. Mean $=0.8\cdot2.2+0.2\cdot(-8)=0.16$, matching the true gradient. Second moment $=0.8\cdot4.84+0.2\cdot64=16.672$. Variance $=16.672-0.0256=16.646$, standard deviation $4.08$ against a signal of $0.16$.`,
      String.raw`Baseline $b=\mathbb{E}[r]=0.8\cdot11+0.2\cdot10=10.8$: samples are $(11-10.8)\cdot0.2=0.04$ (probability $0.8$) and $(10-10.8)(-0.8)=0.64$ (probability $0.2$). Mean $=0.032+0.128=0.16$ (unchanged), second moment $=0.8\cdot0.0016+0.2\cdot0.4096=0.0832$, variance $0.0576$. The variance dropped by a factor $16.646/0.0576=289$. In terms of samples needed for a signal-to-noise ratio of $1$ (variance over mean squared): $650$ samples without a baseline versus $2.25$ with it.`,
      String.raw`Optimal constant baseline. The variance is $\mathbb{E}[(r-b)^2s^2]-J'^2$ with $s=a-p$, minimized at $b^*=\mathbb{E}[rs^2]/\mathbb{E}[s^2]$. Here $s^2=0.04$ (for $a=1$) or $0.64$ (for $a=0$), so $b^*=\dfrac{0.8\cdot11\cdot0.04+0.2\cdot10\cdot0.64}{0.8\cdot0.04+0.2\cdot0.64}=\dfrac{1.632}{0.16}=10.2$. With $b^*$ both samples equal $0.16$: $(11-10.2)\cdot0.2=0.16$ and $(10-10.2)(-0.8)=0.16$. The variance is exactly $0$. This is special to two actions; with more actions an optimal constant baseline reduces variance but does not eliminate it.`
    ],
    answer: String.raw`$\nabla_\theta J=\mathbb{E}[R\sum_t\nabla\log\pi(a_t|s_t)]$, with the dynamics terms disappearing because they do not depend on $\theta$. A baseline $b(s_t)$ adds $b\,\nabla\sum_a\pi(a|s)=0$, so it is unbiased, but a baseline depending on $a_t$ is biased. In the bandit the true gradient is $0.16$ and the single-sample variance is $16.646$ without a baseline, $0.0576$ with $b=\mathbb{E}[r]=10.8$ (a $289\times$ reduction), and $0$ with the optimal $b^*=10.2$.`,
    check: "Exact enumeration over the two actions gave the means and variances above (0.16 in all three cases; 16.6464, 0.0576 and 3.5e-18). A 10^6-sample simulation gave variances 16.73, 0.0579 and about 1e-31 with sample means 0.146, 0.161 and 0.160 (the noise in the first mean is consistent with its standard error 0.004). The action-dependent baseline b = r(a) gave a mean estimate of exactly 0 instead of 0.16. A 3-armed softmax bandit with rewards (1,2,3) at uniform policy gave total variance 2.889 without a baseline and 0.222 with b = 2, matching the exact values 28/9 - 2/9 and 2/9.",
    followups: [
      {
        question: String.raw`In group-based methods (for example RLOO or GRPO-style training) $K$ samples $a_1,\dots,a_K$ for the same prompt are drawn and the baseline for sample $i$ is the mean reward of the other $K-1$ samples. Why is that unbiased, and what if the mean includes sample $i$ itself?`,
        answer: [
          String.raw`The leave-one-out baseline $b_i=\frac1{K-1}\sum_{j\ne i}r_j$ is independent of $a_i$ because the samples are independent, so $\mathbb{E}[b_i\nabla\log\pi(a_i)]=\mathbb{E}[b_i]\,\mathbb{E}[\nabla\log\pi(a_i)]=0$: it is a valid baseline in the sense of part (b).`,
          String.raw`If the baseline is the full group mean $\bar r=\frac1K\sum_jr_j$ the baseline depends on $a_i$ through $r_i/K$. Then $\mathbb{E}[(r_i-\bar r)s_i]=(1-\tfrac1K)\mathbb{E}[r_is_i]-\tfrac1K\sum_{j\ne i}\mathbb{E}[r_j]\mathbb{E}[s_i]=(1-\tfrac1K)\nabla J$, because $\mathbb{E}[s_i]=0$. The gradient is scaled by $(K-1)/K$ but its direction is unbiased, which is harmless for small step sizes though it changes the effective learning rate.`
        ]
      },
      {
        question: String.raw`For a softmax policy over $n$ actions with logits $\theta$, what is $\nabla_\theta\log\pi(a)$ and how does it connect to the cross-entropy gradient?`,
        answer: [
          String.raw`$\log\pi(a)=\theta_a-\log\sum_je^{\theta_j}$, so $\nabla_\theta\log\pi(a)=e_a-\pi$, the negative of the cross-entropy gradient $\pi-e_a$ for target $a$. The Bernoulli case $a-p$ is the $n=2$ instance.`,
          "Thus REINFORCE with advantage $A=r-b$ is cross-entropy training on the sampled action, with each sample's loss weighted by $A$: it raises the log-probability of actions with positive advantage and lowers it otherwise. In the 3-armed example with rewards $(1,2,3)$ and uniform policy the true gradient is $(-1/3,0,1/3)$; the total estimator variance is $2.889$ without a baseline and $0.222$ with $b=2$."
        ]
      }
    ],
    pitfalls: "Interviewers expect the log-derivative trick, the observation that dynamics terms vanish (so no model is needed), and a short proof that E[b(s) grad log pi] = b grad(sum pi) = 0 with a clear statement of what b may depend on. The bandit part tests whether the candidate can compute actual variances: enumerate the two samples and probabilities, do not hand-wave. Common mistakes: letting the baseline depend on the action, believing a baseline changes the expected gradient, or forgetting that a poor baseline can increase variance. Strong candidates mention the optimal baseline E[R s^2]/E[s^2] and note that the value function is a practical, near-optimal choice."
  },
  "iq:rope-relative-position-extension": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Transformers · rotations · positional encoding",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind)",
    question: String.raw`Rotary position embeddings (RoPE) split a $d$-dimensional query or key into $d/2$ pairs and rotate pair $i$ at position $m$ by the angle $m\theta_i$ with $\theta_i=b^{-2i/d}$, $b=10000$, $i=0,\dots,d/2-1$. So $q_m=R_mq$ with $R_m=\operatorname{blockdiag}\big(\operatorname{Rot}(m\theta_0),\dots,\operatorname{Rot}(m\theta_{d/2-1})\big)$. (a) Prove $R_m^\top R_n=R_{n-m}$ and hence that the score $q_m^\top k_n$ depends on positions only through $n-m$. (b) For $d=128$ compute the wavelengths of the fastest and slowest bands, and how many bands complete less than one full rotation within a context of $4096$. (c) A model trained at context $4096$ is to be run at $16384$. Why does naive extrapolation fail, what is position interpolation, and what does it cost? (d) What base change gives the "NTK-aware" variant?`,
    hints: [
      String.raw`Each pair is a point in the complex plane, and $\operatorname{Rot}(\phi)$ is multiplication by $e^{i\phi}$. Then $R_m^\top$ is multiplication by $e^{-im\theta}$.`,
      String.raw`A wavelength is the position shift after which the angle $m\theta_i$ increases by $2\pi$, so $\lambda_i=2\pi/\theta_i$.`,
      "At a new, longer position the slowest bands reach angles the model never saw during training. Position interpolation rescales positions so that the angles stay within the trained range."
    ],
    solution: [
      String.raw`(a) Write $\operatorname{Rot}(\phi)=\begin{pmatrix}\cos\phi&-\sin\phi\\\sin\phi&\cos\phi\end{pmatrix}$. It is orthogonal with $\operatorname{Rot}(\phi)^\top=\operatorname{Rot}(-\phi)$, and by the angle-addition formulas $\operatorname{Rot}(\phi_1)\operatorname{Rot}(\phi_2)=\operatorname{Rot}(\phi_1+\phi_2)$ (equivalently, $e^{i\phi_1}e^{i\phi_2}=e^{i(\phi_1+\phi_2)}$). Hence $\operatorname{Rot}(m\theta)^\top\operatorname{Rot}(n\theta)=\operatorname{Rot}((n-m)\theta)$. Applying this blockwise gives $R_m^\top R_n=R_{n-m}$.`,
      String.raw`Therefore $$q_m^\top k_n=(R_mq)^\top(R_nk)=q^\top R_m^\top R_nk=q^\top R_{n-m}k,$$ which depends on the content vectors $q,k$ and the offset $n-m$ only. In complex form, with $q_i,k_i\in\mathbb{C}$ the pair-$i$ components: $$q_m^\top k_n=\operatorname{Re}\sum_{i=0}^{d/2-1}\overline{q_i}\,k_i\,e^{\mathrm{i}(n-m)\theta_i}=\sum_i|q_i||k_i|\cos\big((n-m)\theta_i+\varphi_i\big),$$ where $\varphi_i$ is the phase difference of the pair. So the score is a trigonometric sum in the offset, with frequencies $\theta_i$ and content-dependent amplitudes and phases. RoPE is applied to $q$ and $k$ only, never to $v$, so attention is invariant to shifting all positions by a constant.`,
      String.raw`(b) Wavelength $\lambda_i=2\pi/\theta_i=2\pi b^{2i/d}$, a geometric ladder. For $d=128$: $\lambda_0=2\pi=6.28$ tokens (angle $1$ rad per token), $\lambda_{16}=62.8$, $\lambda_{32}=628$, $\lambda_{48}=6283$, and the slowest band $i=63$ has $\theta_{63}=10000^{-126/128}=1.155\times10^{-4}$ and a wavelength of $54{,}410$ tokens.`,
      String.raw`Bands with $\lambda_i>4096$ never complete a rotation within the training context. Counting, $18$ of $64$ bands qualify ($23$ have $\lambda>2048$ and $4$ have $\lambda>32{,}768$). These slow bands behave almost like absolute-position features: band $63$ rotates only $4096\cdot1.155\times10^{-4}=0.473$ rad, $0.075$ of a turn, over the whole training context. The fast bands resolve exact local offsets; the slow ones encode coarse long-range position.`,
      "(c) Naive extrapolation. At offsets up to $16384$ the angle of band $63$ reaches $1.89$ rad, four times the maximum $0.473$ rad ever seen in training, so the model faces query-key phase relationships (and logit patterns) it never learned. The fast bands have wrapped many times and are fine, because they have seen all phases. Empirically perplexity explodes beyond the trained length.",
      String.raw`Position interpolation (Chen et al., 2023) replaces position $m$ by $m/s$ with scale $s=16384/4096=4$, so all angles stay within the trained range: band $63$ again reaches at most $0.473$ rad. A short fine-tune then adapts the model. Cost: neighboring tokens are now rotated by $1/s$ of the old angle, so the fastest band moves $0.25$ rad per token instead of $1$ rad, and the model's resolution of fine local order is compressed by $4\times$ in every band, including those that never needed interpolation.`,
      String.raw`(d) NTK-aware scaling instead changes the base so that high frequencies are barely touched while the lowest frequency is stretched by exactly $s$. Requiring $\theta_{d/2-1}'=\theta_{d/2-1}/s$ with $\theta_i'=b'^{-2i/d}$ gives $b'^{-(d-2)/d}=b^{-(d-2)/d}/s$, so $$b'=b\,s^{d/(d-2)}.$$ For $d=128$ and $s=4$: $b'=10000\cdot4^{128/126}=40{,}890$. Then band $0$ is unchanged ($\theta_0=1$ for any base) and band $63$ is exactly $4\times$ slower, with a smooth interpolation in between. YaRN refines this per-band, interpolating only bands whose wavelength exceeds the training context.`,
      String.raw`Long-range decay. If $q=k$ with equal energy in every band, the score is proportional to $\frac{2}{d}\sum_i\cos(\Delta\theta_i)$. Numerically, for $d=128$ this average is $1$ at $\Delta=0$, $0.970$ at $1$, $0.669$ at $10$, $0.477$ at $100$, $0.159$ at $1000$ and $-0.028$ at $10{,}000$. It decays with distance as the bands dephase, which is the intuition behind RoPE's long-term decay property.`
    ],
    answer: String.raw`$R_m^\top R_n=R_{n-m}$ because rotations compose by adding angles, so $q_m^\top k_n=q^\top R_{n-m}k=\sum_i|q_i||k_i|\cos((n-m)\theta_i+\varphi_i)$. For $d=128$, $b=10000$: wavelengths run from $2\pi=6.28$ to $54{,}410$ tokens, and $18$ of $64$ bands have $\lambda>4096$. Extrapolating $4\times$ gives angles up to $1.89$ rad in the slowest band versus $0.473$ rad seen in training; position interpolation uses $m/4$ to stay in range at the cost of $4\times$ compressed local resolution; NTK-aware scaling uses $b'=b\cdot4^{128/126}\approx40{,}890$.`,
    check: "Numerical check with random q, k of dimension 128: the score at (m,n) = (5,9), (105,109), (1005,1009), (4000,4004) was 16.0172 in all four cases, and equal to q^T R_4 k; the matrix identity R_7^T R_19 = R_12 held to 8.9e-16. Wavelengths from the formula: 6.283, 62.83, 628.3, 6283 and 54,410 at bands 0, 16, 32, 48, 63. Bands with wavelength above 4096: 18 of 64. NTK base for s = 4: 40,889.94, giving band ratios 1.0 for band 0 and 0.25 for band 63. Mean cosine over bands: 1, 0.970, 0.669, 0.477, 0.159, -0.028 at offsets 0, 1, 10, 100, 1000, 10000.",
    followups: [
      {
        question: "Why must the head dimension be even for RoPE, and why is the rotation applied to the queries and keys but not to the values?",
        answer: [
          "Rotations act on $2$-dimensional planes, so coordinates are grouped in pairs and $d$ must be even. Each pair needs its own frequency, which is why there are $d/2$ frequencies.",
          String.raw`Position must enter the attention logit, which depends on $q^\top k$ only; the relative-position property follows from rotating $q$ and $k$. The values carry content that is averaged by the attention weights, and rotating them would make the output depend on absolute position in an unwanted way without being needed to encode relative position, since the weights already know the offsets.`
        ]
      },
      {
        question: "The slowest band has wavelength $54{,}410$ and the training context is $4096$. Why is that not wasteful, and what is the argument for the base $10000$ being too small for very long contexts?",
        answer: [
          "Slow bands act like a coarse absolute-position signal that stays almost constant over local windows, which lets attention distinguish near from far tokens smoothly. They also give a continuum of scales, like digits of different place value in a number, so each offset has a nearly unique code over the range of wavelengths covered.",
          String.raw`For a context much longer than the longest wavelength the codes repeat (aliasing): offsets $n-m$ and $n-m+54{,}410$ look the same in every band up to dephasing of the fastest bands. Raising the base lengthens the longest wavelength (for example $b'=40{,}890$ gives about $2\pi\cdot40890^{126/128}=2.2\times10^{5}$ tokens), which is one reason long-context models use bases of $10^{5}$ to $10^{6}$.`
        ]
      }
    ],
    pitfalls: "Interviewers expect the proof in one line using the angle-addition formula or complex multiplication, with a clear statement that the dot product becomes q^T R_{n-m} k. The wavelength computation tests whether candidates know that theta_i is a geometric ladder with period 2*pi/theta_i. For extension, the point is that extrapolation fails because low-frequency bands see unseen angles, interpolation fixes that by compressing positions, and the cost is lost local resolution; NTK-aware and YaRN interpolate selectively. Common mistakes: claiming that attention weights depend only on relative position (the content vectors still matter), confusing frequency with period, and applying the rotation to values."
  },
  "iq:lora-low-rank-adaptation": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Linear algebra · fine-tuning · low-rank approximation",
    where: "Typical of AI research interviews (OpenAI, Anthropic, DeepMind) and ML engineering screens",
    question: String.raw`LoRA freezes a weight $W\in\mathbb{R}^{d\times d}$ and learns $\Delta W=\frac{\alpha}{r}BA$ with $B\in\mathbb{R}^{d\times r}$, $A\in\mathbb{R}^{r\times d}$. (a) For $d=4096$ and $r=8$ count the trainable parameters and compare with full fine-tuning of one matrix; what does adapting the query and value matrices in all 32 layers of a 7B model cost? (b) State the Eckart-Young theorem and use it to say what the best rank-$r$ update can achieve; give numbers for a matrix with singular values $\sigma_i=1/i$. (c) Why is $B$ initialized to zero and $A$ randomly, and what goes wrong with the other choices? (d) What does the factor $\alpha/r$ do? (e) Show that the adapter can be merged into $W$ for inference.`,
    hints: [
      String.raw`The parameters of $B$ and $A$ are $dr$ each. For gradients, remember that with $h=Wx+\frac\alpha rBAx$ the loss gradient $G=\partial L/\partial h$ gives $\partial L/\partial B=\frac\alpha rG(Ax)^\top$ and $\partial L/\partial A=\frac\alpha rB^\top Gx^\top$.`,
      String.raw`For Eckart-Young, the error of truncating the SVD at rank $r$ is controlled by the discarded singular values: $\|W-W_r\|_F^2=\sum_{i>r}\sigma_i^2$ and $\|W-W_r\|_2=\sigma_{r+1}$.`,
      "For the scaling question compare how much the loss can decrease in the first step with learning rate fixed, as a function of $r$ and of the scaling factor, for an adaptive optimizer and for plain SGD."
    ],
    solution: [
      String.raw`(a) A full matrix has $d^2=4096^2=16{,}777{,}216$ parameters. LoRA has $dr+rd=2dr=2\cdot4096\cdot8=65{,}536$, which is $1/256=0.39\%$ of the matrix. Adapting $W_q$ and $W_v$ in $32$ layers gives $2\cdot32\cdot65{,}536=4{,}194{,}304$ parameters, about $0.062\%$ of a $6.7$B-parameter model (adapting all four attention matrices doubles it to $8.4$M). Compute is also tiny: the adapter path costs $4dr=131{,}072$ FLOPs per token per matrix against $2d^2=33.5$M for the dense product.`,
      String.raw`(b) Eckart-Young-Mirsky: if $W=\sum_i\sigma_iu_iv_i^\top$ is the SVD, the truncation $W_r=\sum_{i\le r}\sigma_iu_iv_i^\top$ is the best rank-$r$ approximation in both the Frobenius and the spectral norm, with $$\|W-W_r\|_F^2=\sum_{i>r}\sigma_i^2,\qquad\|W-W_r\|_2=\sigma_{r+1}.$$ Sketch for the spectral norm: any rank-$r$ matrix $M$ has a null space of dimension at least $d-r$, which meets the span of the top $r+1$ right singular vectors in a unit vector $v$; then $\|(W-M)v\|=\|Wv\|\ge\sigma_{r+1}$. Frobenius follows from Weyl's inequalities $\sigma_i(W-M)\ge\sigma_{r+i}(W)$.`,
      String.raw`Numbers for a $512\times512$ matrix with $\sigma_i=1/i$: $r=8$ gives Frobenius error $\sqrt{\sum_{i>8}i^{-2}}=0.3399$ (relative to $\|W\|_F=1.28$: $26.5\%$) and spectral error $1/9=0.111$; $r=32$ gives $0.1698$ ($13.2\%$) and $0.0303$; $r=1$ gives $0.802$. For fine-tuning, the relevant matrix is the ideal update $\Delta W^*$ of full fine-tuning, and the best any rank-$r$ LoRA can do is $\sum_{i>r}\sigma_i(\Delta W^*)^2$. LoRA works when $\Delta W^*$ has a rapidly decaying spectrum, which is the empirical finding. The bound is a floor, since gradient descent does not compute the SVD of $\Delta W^*$.`,
      String.raw`(c) Initialization. With $B=0$ the adapter output $\Delta W\,x=0$, so training starts from the exact pretrained function. The gradients are $\partial L/\partial B=\frac\alpha rG(Ax)^\top\ne0$ and $\partial L/\partial A=\frac\alpha rB^\top Gx^\top=0$. So $B$ moves first and then $A$ receives gradients through the now nonzero $B$. In a toy $48\times64$ layer with $r=4$ the gradient norms at initialization were $\|\partial L/\partial B\|=1868$ versus $\|\partial L/\partial A\|=0$ exactly.`,
      String.raw`Alternatives. If $A=0$ and $B=0$ both gradients vanish: a saddle point, and nothing is ever learned. If both are random and nonzero, $\Delta W=\frac\alpha rBA$ is a random perturbation of the pretrained model at step $0$, which can damage it. Zero $B$ with random $A$ is the choice that avoids both problems (A random so that $Ax$ carries information and $B$'s gradient is nonzero).`,
      String.raw`(d) The factor $\alpha/r$. Consider the first optimizer step. Take $B=0$, $\partial L/\partial B=sG_WA^\top$ with $s=\alpha/r$ and $G_W=\partial L/\partial W$. With an Adam-like step each entry of $B$ moves by about the learning rate $\eta$ in the sign direction, and the first-order loss decrease is $\eta\,s\sum_{k=1}^r\|G_Wa_k\|_1\propto s\,r$. With $s=\alpha/r$ this is independent of $r$: changing the rank does not require re-tuning the learning rate, and $\alpha$ plays the role of a fixed gain.`,
      String.raw`The conclusion depends on the optimizer. With plain SGD the first step is $B_1=-\eta sG_WA^\top$, so $\Delta W=sB_1A=-\eta s^2G_WA^\top A$, and the loss decrease is $\eta s^2\|G_WA^\top\|_F^2\propto s^2r$; keeping it independent of $r$ would require $s\propto1/\sqrt r$, the argument behind rank-stabilized LoRA. Verified numerically (first-step progress for a $256\times256$ gradient, $\alpha=16$): with $s=\alpha/r$ the Adam-like progress was $3.26,3.26,3.25,3.27$ for $r=2,8,32,128$ (constant), while SGD progress fell as $31.7,8.0,2.0,0.51$; with $s=\alpha/\sqrt r$ the SGD progress was constant ($63$ to $66$).`,
      String.raw`(e) Merging. The adapted layer is $h=Wx+\frac\alpha rB(Ax)$. Since matrix multiplication is associative and distributive, $h=\big(W+\frac\alpha rBA\big)x=W'x$. So the merged weight $W'=W+\frac\alpha rBA$ gives exactly the same output with no extra latency, and $\operatorname{rank}(BA)\le r$ (numerically $4$ for $r=4$). The merge is reversible ($W=W'-\frac\alpha rBA$), and different adapters can be swapped or summed. In a test the maximum difference was $1.4\times10^{-14}$ in float64 and $2.9\times10^{-6}$ in float32 (rounding only). Caveat: merging into a quantized base (QLoRA) needs a re-quantization step that adds rounding error, so many deployments keep the adapter separate.`,
      "Memory view. Full fine-tuning of a $7$B model with Adam in mixed precision needs about $16$ bytes per parameter ($112$ GB: weights, gradients, FP32 master copy and two moments). With LoRA the frozen base weights need no gradients or optimizer states; only the $4$ million adapter parameters do, so training memory is roughly the $14$ GB of BF16 weights plus activations plus a few tens of megabytes of adapter state."
    ],
    answer: String.raw`One LoRA pair has $2dr=65{,}536$ parameters versus $d^2=16{,}777{,}216$ ($0.39\%$); query and value adapters in 32 layers total $4.19$M. Eckart-Young: the best rank-$r$ approximation is the truncated SVD with errors $\sqrt{\sum_{i>r}\sigma_i^2}$ (Frobenius) and $\sigma_{r+1}$ (spectral); for $\sigma_i=1/i$ and $r=8$ these are $0.340$ and $0.111$. $B=0$ makes the initial function exact while $\partial L/\partial B\ne0$ lets learning start (setting $A=0$ as well would be a saddle). With Adam the first-step progress is proportional to $s\,r$, so $s=\alpha/r$ makes it independent of the rank. The update merges exactly: $W'=W+\frac\alpha rBA$.`,
    check: "Counts are exact integers (16,777,216 versus 65,536 = 1/256; 4,194,304 for 32 layers x 2 matrices). A 512 x 512 matrix with singular values 1/i gave Frobenius errors 0.80186 (r=1), 0.33994 (r=8), 0.16975 (r=32), equal to the tail sums to 15 digits, and spectral errors 0.5, 0.1111, 0.0303 (sigma_{r+1}). Gradient test on a 48 x 64 layer with r = 4: ||dL/dB|| = 1867.6 and ||dL/dA|| = 0.0 at B = 0, and doubling alpha from 8 to 16 doubled ||dL/dB|| (3735.2). Merge error 1.4e-14 (float64). First-step progress versus rank is quoted in the solution.",
    followups: [
      {
        question: String.raw`After the first SGD step on $B$ (starting from $B=0$), what is $\Delta W$, and what does it say about how LoRA learns?`,
        answer: [
          String.raw`$B_1=-\eta sG_WA^\top$ and $\Delta W=sB_1A=-\eta s^2G_W(A^\top A)$. The matrix $A^\top A$ is symmetric of rank at most $r$, so the update is the full gradient $G_W$ projected onto the row space of $A$. If the entries of $A$ have variance $1/d$ then $\mathbb{E}[A^\top A]=(r/d)I$ and in expectation the update is a plain gradient step with learning rate $\eta s^2r/d$.`,
          "So early LoRA training is gradient descent restricted to a random $r$-dimensional subspace of input directions; later steps also rotate $A$. The loss can only fall quickly if most of the gradient lives in that subspace, which again requires the useful update to be low-rank."
        ]
      },
      {
        question: String.raw`Two LoRA adapters of rank $r_1$ and $r_2$ trained on different tasks are merged into the same weight by $W'=W+\Delta_1+\Delta_2$. What is the maximum rank of the combined update, and why can the merged model still behave poorly on both tasks?`,
        answer: [
          String.raw`Rank is subadditive: $\operatorname{rank}(\Delta_1+\Delta_2)\le r_1+r_2$, so the merged update is at most rank $r_1+r_2$. Each adapter fits its own task given the pretrained $W$; the sum applies both perturbations at once.`,
          String.raw`The model output is nonlinear in the weights, so the effect of $\Delta_1+\Delta_2$ is not the sum of the effects, and the two subspaces may overlap and interfere. Merging works well when the updates are small and nearly orthogonal; otherwise weighted merging, orthogonalization or routing between separate adapters is needed.`
        ]
      }
    ],
    pitfalls: "Interviewers expect the count 2dr versus d^2, the statement of Eckart-Young with both norms, and a correct account of initialization: B = 0 gives an exact start and nonzero gradient for B, whereas zeroing both gives a saddle. The alpha/r factor is where claims go wrong: it is optimizer dependent (constant first-step progress under Adam-like updates, but 1/sqrt(r) is the stable choice for SGD-like dynamics). Common mistakes: saying that LoRA approximates W rather than the update, forgetting that the merge is exact only without quantization, and claiming that Eckart-Young says gradient descent finds the SVD."
  },
  "iq:ridge-regression-svd-shrinkage": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Linear regression · regularization · SVD",
    where: "Typical of quant research and ML interviews (Two Sigma, Citadel, Google, Meta)",
    question: String.raw`For $y=Xw+\varepsilon$ with $X\in\mathbb{R}^{n\times p}$, ridge regression minimizes $\|y-Xw\|^2+\lambda\|w\|^2$. (a) Derive the closed form and say why it exists even when $X^\top X$ is singular. (b) Show that it is the MAP estimate under a Gaussian prior and identify $\lambda$. (c) Using the SVD $X=U\Sigma V^\top$, derive the shrinkage factors $\sigma_i^2/(\sigma_i^2+\lambda)$ and the effective degrees of freedom. (d) Let $X$ have singular values $(10,1,0.01)$ and $\lambda=1$ with noise variance $1$. Compute the shrinkage factors, the degrees of freedom, the condition numbers of $X^\top X$ and $X^\top X+\lambda I$, and the estimation error of OLS versus ridge when the true coefficient has unit component along each right singular vector.`,
    hints: [
      String.raw`Set the gradient to zero: $-2X^\top(y-Xw)+2\lambda w=0$. Is $X^\top X+\lambda I$ invertible?`,
      String.raw`For MAP write the negative log posterior. For the SVD, note $X^\top X+\lambda I=V(\Sigma^2+\lambda I)V^\top$.`,
      String.raw`Along the direction $v_i$ the OLS estimate has variance $\sigma^2/\sigma_i^2$. What are the variance and bias of the ridge estimate along that direction?`
    ],
    solution: [
      String.raw`(a) The gradient is $-2X^\top(y-Xw)+2\lambda w=0$, giving $(X^\top X+\lambda I)w=X^\top y$ and $$\hat w=(X^\top X+\lambda I)^{-1}X^\top y.$$ For $\lambda>0$ the matrix $X^\top X+\lambda I$ has eigenvalues $\sigma_i^2+\lambda\ge\lambda>0$, so it is positive definite and invertible whatever the rank of $X$ (collinear features, or $p>n$). The objective is strictly convex, so the solution is unique.`,
      String.raw`(b) Assume $y|w\sim\mathcal{N}(Xw,s^2I)$ and the prior $w\sim\mathcal{N}(0,\tau^2I)$. The negative log posterior is $\frac{1}{2s^2}\|y-Xw\|^2+\frac{1}{2\tau^2}\|w\|^2+\text{const}$. Multiplying by $2s^2$ gives the ridge objective with $$\lambda=\frac{s^2}{\tau^2}.$$ The posterior is Gaussian with mean equal to the ridge estimate and covariance $s^2(X^\top X+\lambda I)^{-1}$, so MAP equals the posterior mean. Weak prior ($\tau\to\infty$) gives $\lambda\to0$ (OLS); strong prior gives heavy shrinkage. For example $s=2$, $\tau=0.5$ gives $\lambda=16$.`,
      String.raw`(c) With $X=U\Sigma V^\top$, $(X^\top X+\lambda I)^{-1}X^\top=V(\Sigma^2+\lambda I)^{-1}\Sigma U^\top$, so $$\hat w=\sum_i v_i\frac{\sigma_i}{\sigma_i^2+\lambda}(u_i^\top y),\qquad X\hat w=\sum_iu_i\,\underbrace{\frac{\sigma_i^2}{\sigma_i^2+\lambda}}_{f_i}\,(u_i^\top y).$$ OLS has $f_i=1$. Ridge keeps directions with $\sigma_i^2\gg\lambda$ (factor $\approx1$) and shrinks directions with $\sigma_i^2\ll\lambda$ (factor $\approx\sigma_i^2/\lambda$). The hat matrix is $H=\sum_if_iu_iu_i^\top$ and the effective degrees of freedom are $$\operatorname{df}(\lambda)=\operatorname{tr}H=\sum_i\frac{\sigma_i^2}{\sigma_i^2+\lambda},$$ decreasing from $\operatorname{rank}X$ at $\lambda=0$ to $0$ as $\lambda\to\infty$.`,
      String.raw`(d) Shrinkage factors at $\lambda=1$ for $\sigma=(10,1,0.01)$: $\frac{100}{101}=0.9901$, $\frac12=0.5$ and $\frac{10^{-4}}{1+10^{-4}}=0.0001$. Degrees of freedom: $0.9901+0.5+0.0001=1.4902$ versus $3$ for OLS. Other $\lambda$: $2.4999$ at $\lambda=10^{-4}$, $1.9999$ at $0.01$ and $0.5099$ at $100$.`,
      String.raw`Conditioning. $\kappa(X^\top X)=(\sigma_{\max}/\sigma_{\min})^2=(10/0.01)^2=10^6$, so solving the normal equations loses about six digits. For ridge, $\kappa(X^\top X+\lambda I)=\frac{\sigma_{\max}^2+\lambda}{\sigma_{\min}^2+\lambda}=\frac{101}{1.0001}=100.99$: the smallest eigenvalue is lifted from $10^{-4}$ to about $1$, which collapses the condition number by four orders of magnitude.`,
      String.raw`Error analysis. Along $v_i$ with noise variance $s^2=1$ the OLS variance is $s^2/\sigma_i^2=(0.01,\,1,\,10^4)$. The ridge estimator has variance $s^2\sigma_i^2/(\sigma_i^2+\lambda)^2=(0.0098,\,0.25,\,10^{-4})$ and squared bias $\big(\lambda w_i/(\sigma_i^2+\lambda)\big)^2=(9.8\times10^{-5},\,0.25,\,0.9998)$ with $w_i=1$. Totals: OLS $10{,}001.0$ (all variance, dominated by the weak direction), ridge $0.0098+0.25+10^{-4}+0.0001+0.25+0.9998=1.5098$. The weak direction ($\sigma_3=0.01$) has no usable information, and ridge gives up on it (bias $\approx1$) in exchange for removing a variance of $10^4$.`,
      String.raw`Among the values of $\lambda$ tried, the theoretical total error is $1.853$ ($\lambda=0.1$), $1.655$ ($0.3$), $1.510$ ($1$) and $1.635$ ($3$), so $\lambda\approx1$ is close to optimal here; in practice choose $\lambda$ by cross-validation. Ridge is the bias-variance trade-off in its simplest form: increasing $\lambda$ always lowers variance and raises bias, and for small enough $\lambda>0$ the total error of ridge is lower than OLS.`
    ],
    answer: String.raw`$\hat w=(X^\top X+\lambda I)^{-1}X^\top y$, which exists for any $\lambda>0$; it is the MAP estimate with prior $\mathcal{N}(0,\tau^2I)$ and $\lambda=s^2/\tau^2$. In the SVD basis the fit is shrunk by $\sigma_i^2/(\sigma_i^2+\lambda)$ and $\operatorname{df}=\sum_i\sigma_i^2/(\sigma_i^2+\lambda)$. For $\sigma=(10,1,0.01)$ and $\lambda=1$: factors $(0.990,0.5,0.0001)$, $\operatorname{df}=1.490$, condition number $10^6\to100.99$, and total coefficient mean squared error $10{,}001$ (OLS) versus $1.51$ (ridge).`,
    check: "A simulation with a 200 x 3 design having exactly these singular values and 20,000 noise draws gave a total mean squared error of 9834 for OLS (theory 10,001; the OLS error is dominated by rare huge errors along the weak direction, so the sample mean is noisy) and 1.5098 for ridge (theory 1.5098). Condition numbers computed numerically: 1.0e6 and 100.99. The MAP interpretation was checked by minimizing the Gaussian negative log posterior with BFGS: it reproduced the closed form to six digits. The trace of the hat matrix was 1.49020. A two-collinear-column example (x2 = x1 + 0.01 noise, condition number 29,619) gave OLS coefficients (-8.95, 10.80) versus ridge (0.857, 0.970) for the true (1,1).",
    followups: [
      {
        question: String.raw`When $p>n$ (more features than samples) what does ridge converge to as $\lambda\to0^+$?`,
        answer: [
          String.raw`The limit is the minimum-norm interpolating solution $\hat w=X^+y=V\Sigma^{+}U^\top y$ with $X^+$ the Moore-Penrose pseudoinverse: factors $\sigma_i/(\sigma_i^2+\lambda)\to1/\sigma_i$ for $\sigma_i>0$ and $0$ for the null directions, which ridge sets exactly to zero for every $\lambda$.`,
          "This is also what gradient descent from $w=0$ converges to on the least-squares objective, because its iterates stay in the row space of $X$. The \"ridgeless\" limit is the starting point of the analysis of benign overfitting and double descent in over-parameterized models."
        ]
      },
      {
        question: "Give the leave-one-out cross-validation error of ridge without refitting, and say where the degrees of freedom appear.",
        answer: [
          String.raw`For a linear smoother $\hat y=Hy$, the leave-one-out residual is $e_i/(1-H_{ii})$, where $e_i=y_i-\hat y_i$ is the ordinary residual. So $\text{LOOCV}=\frac1n\sum_i\big(e_i/(1-H_{ii})\big)^2$, computed from a single fit using the SVD to get all $H_{ii}=\sum_jf_ju_{ij}^2$ at every $\lambda$ cheaply.`,
          String.raw`Generalized cross-validation replaces $H_{ii}$ by its average $\operatorname{tr}H/n=\operatorname{df}/n$, giving $\text{GCV}=\frac1n\|y-\hat y\|^2/(1-\operatorname{df}/n)^2$. This is where the effective degrees of freedom from part (c) enter: a ridge fit with $\operatorname{df}=1.49$ is penalized as if it used $1.49$ parameters, not $3$.`
        ]
      }
    ],
    pitfalls: "Interviewers want the closed form and why it is always solvable, the Bayesian reading with lambda = noise variance over prior variance, and the SVD shrinkage derivation. The numbers show whether the candidate can reason about conditioning: kappa of the normal equations is the square of kappa(X), ridge lifts the smallest eigenvalue. Common mistakes: penalizing the intercept, not standardizing features, treating lambda as unitless, saying that ridge sets coefficients to zero (it shrinks but does not select), and confusing the shrinkage of coefficients with the shrinkage of the fit."
  },
  "iq:numerical-precision-fp16-bf16": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Floating point · numerical stability · mixed-precision training",
    where: "Typical of ML systems and infrastructure interviews (NVIDIA, Google, OpenAI, Meta)",
    question: "(a) Give the number of exponent and mantissa bits of float16 (fp16), bfloat16 (bf16) and float32, and from them the largest finite value, the smallest positive normal number and the machine epsilon (spacing at $1$) of each. (b) What is the largest argument $x$ for which $e^x$ does not overflow in fp16? Show what a naive softmax of the logits $(12,11,10)$ computes in fp16 and how the log-sum-exp trick fixes it. (c) Why does mixed-precision training with fp16 need loss scaling, and why does bf16 normally not? Demonstrate with a gradient of size $10^{-8}$. (d) Show with a concrete accumulation why sums should be carried in float32.",
    hints: [
      String.raw`A format with $e$ exponent bits has bias $2^{e-1}-1$ and normal exponents from $2-2^{e-1}$ to $2^{e-1}-1$; the largest value is $(2-2^{-m})\cdot2^{\text{emax}}$ for $m$ mantissa bits, and the epsilon is $2^{-m}$.`,
      String.raw`The overflow threshold is $\ln(\text{max value})$ (up to a rounding detail). For softmax subtract the maximum before exponentiating: $\operatorname{softmax}(z)=\operatorname{softmax}(z-c)$ for any constant $c$.`,
      "The smallest positive fp16 number (subnormal) is $2^{-24}$. A number below half of it rounds to zero."
    ],
    solution: [
      String.raw`(a) Layouts (sign, exponent, mantissa): fp16 has $(1,5,10)$, bf16 $(1,8,7)$ and fp32 $(1,8,23)$. For fp16: largest finite $(2-2^{-10})\cdot2^{15}=65504$, smallest normal $2^{-14}=6.10\times10^{-5}$, smallest subnormal $2^{-24}=5.96\times10^{-8}$, epsilon $2^{-10}=9.77\times10^{-4}$ (about $3$ decimal digits). For bf16: largest $(2-2^{-7})\cdot2^{127}=3.39\times10^{38}$, smallest normal $2^{-126}=1.18\times10^{-38}$, epsilon $2^{-7}=7.81\times10^{-3}$ (about $2$ digits). For fp32: largest $3.40\times10^{38}$, epsilon $2^{-23}=1.19\times10^{-7}$. bf16 is fp32 with the lower $16$ mantissa bits removed: the same range, much less precision.`,
      String.raw`(b) Overflow. The largest fp16 value is $65504$, and values of at least $65520$ (the midpoint to the next would-be value $65536$) round to infinity. So $e^x$ overflows when $x\ge\ln65520=11.0901$; $\ln65504=11.0899$. Hence $\exp(11)=5.99\times10^4$ is representable but $\exp(11.1)$ is $\infty$ in fp16. In fp32 the same threshold is $\ln(3.4\times10^{38})=88.72$. Logits above about $11$ are common (for example in unnormalized attention scores), so naive code fails.`,
      String.raw`Naive softmax of $(12,11,10)$ in fp16: $e^{12}=1.6\times10^5>65504$, so the first term is $\infty$, the sum is $\infty$ and the output is $(\infty/\infty,\,\text{finite}/\infty,\,\text{finite}/\infty)=(\text{NaN},0,0)$, as observed. The stable form subtracts the maximum: $z-\max z=(0,-1,-2)$, giving $e^{z-c}=(1,0.3679,0.1353)$ with sum $1.5032$ and probabilities $(0.6652,0.2447,0.0900)$; in fp16 the result was $(0.6655,0.2448,0.0901)$, accurate to the format's $3$ digits.`,
      String.raw`Log-sum-exp. $\log\sum_ie^{z_i}=c+\log\sum_ie^{z_i-c}$ with $c=\max_iz_i$. Then every exponent is $\le0$, the largest term is exactly $1$ (no overflow) and the sum is at least $1$ (no log of zero). Example in fp32: $z=(1000,1001,1002)$, naive gives $\infty$ and the stable form gives $1002.4076$; $z=(-1000,-1001)$ naive gives $-\infty$ (all terms underflow to $0$) while the stable form gives $-999.6868$.`,
      String.raw`(c) Underflow of gradients. Activation gradients in deep networks are often $10^{-8}$ to $10^{-4}$. In fp16 values below $2^{-25}\approx3\times10^{-8}$ round to zero, and subnormals between $6\times10^{-8}$ and $6.1\times10^{-5}$ have fewer and fewer significant bits. So $10^{-8}$ becomes $0$ exactly. Loss scaling multiplies the loss by $S$ (for example $S=1024$ or dynamic $S$ up to $2^{15}$), so by the chain rule every gradient is multiplied by $S$, then divides the FP32 master gradients by $S$ before the update.`,
      String.raw`Numbers. With $S=1024$ the gradient $10^{-8}$ becomes $1.025\times10^{-5}$ in fp16 (a subnormal, with relative error $0.12\%$); with $S=32768$ it is $3.28\times10^{-4}$ with relative error $2.8\times10^{-4}$, a normal number. In a simulation with lognormal gradient magnitudes (median $10^{-6}$, log-standard-deviation $2$) $3.9\%$ of the entries flushed to zero and $94\%$ were subnormal in fp16, whereas with $S=1024$ or $S=32768$ none was zero. Too large an $S$ overflows instead ($3\times32768>65504$ gives $\infty$), so dynamic loss scaling halves $S$ when it sees an inf or NaN and skips the step, and grows $S$ again after a run of clean steps.`,
      "bf16 has the exponent range of fp32 ($10^{-38}$ to $10^{38}$), so gradients of $10^{-8}$ are normal numbers and no scaling is needed. The price is precision: epsilon $0.0078$, so $1+0.003=1$ in bf16 (and $1+0.0004=1$ in fp16).",
      String.raw`(d) Accumulation. Adding the number $1$ repeatedly $5000$ times: fp16 stalls at $2048$ (the spacing there is $2$, and $2048+1$ ties and rounds back to even), bf16 stalls at $256$ (spacing $2$ above $256$). Computing $\sum_{i=1}^{100}30^2$ in fp16 gives $\infty$ because $90{,}000>65504$. So matrix multiplications accumulate fp16 or bf16 products in fp32 inside the tensor core, the optimizer keeps FP32 master weights (an update of relative size $10^{-3}$ is lost in bf16 weights), and reductions such as softmax denominators, layer-norm statistics and the loss are done in fp32.`
    ],
    answer: String.raw`fp16: max $65504$, min normal $6.10\times10^{-5}$, epsilon $9.77\times10^{-4}$; bf16: max $3.39\times10^{38}$, min normal $1.18\times10^{-38}$, epsilon $7.81\times10^{-3}$. $e^x$ overflows in fp16 for $x\ge\ln65520\approx11.09$ (fp32: $88.72$), so a naive softmax of $(12,11,10)$ returns $(\text{NaN},0,0)$ while subtracting the maximum gives $(0.6652,0.2447,0.0900)$. Loss scaling lifts small gradients out of the fp16 underflow region ($10^{-8}\to0$ without scaling; $10^{-8}S$ is representable with $S=1024$); bf16 needs none because its range equals fp32's. Accumulate in fp32: an fp16 running sum of ones stalls at $2048$ and a bf16 one at $256$.`,
    check: "Format limits were computed from the bit layouts and cross-checked with numpy.float16 (max 65504, tiny 6.1035e-5, eps 9.766e-4) and float32 (eps 1.19e-7); bf16 values come from its definition (max 3.3895e38, eps 2^-7). In float16, exp(11.0) = 59870 and exp(12) = inf; ln(65504) = 11.0899 and ln(65520) = 11.0901. Naive fp16 softmax of [12,11,10] gave [nan, 0, 0], and the max-subtracted version gave [0.6655, 0.2448, 0.0901] against exact [0.66524, 0.24473, 0.09003]. float16(1e-8) = 0 and float16(1e-8 x 1024) = 1.025e-5; scaled by 32768 it is 3.28e-4. A 5000-term float16 running sum of ones stalls at 2048.0 and the emulated bf16 sum stalls at 256. fp32 log-sum-exp values 1002.4076 and -999.6868 come from numpy.",
    followups: [
      {
        question: String.raw`How can $\log(1+e^x)$ (softplus) be computed stably for all $x$, and what does $\log(1+e^{-20})$ give in fp32 if computed naively?`,
        answer: [
          String.raw`Use $\operatorname{softplus}(x)=\max(x,0)+\log1p(e^{-|x|})$. The exponent $-|x|$ is never positive, so there is no overflow, and $\log1p$ keeps the small argument accurate. For $x=100$ the naive $\log(1+e^{100})$ overflows to $\infty$ in fp32 and the stable form returns $100$.`,
          String.raw`For $x=-20$ the exact value is $2.0612\times10^{-9}$. Naively $1+e^{-20}=1+2\times10^{-9}$ rounds to $1$ in fp32 (epsilon $1.19\times10^{-7}$) so the logarithm gives exactly $0$, a $100\%$ error and a zero gradient signal; $\log1p$ returns $2.0612\times10^{-9}$. The same idea applies to the binary cross-entropy with logits.`
        ]
      },
      {
        question: "What are the FP8 formats used on recent GPUs, and how does their dynamic range force a different scaling strategy?",
        answer: [
          "E4M3 (4 exponent, 3 mantissa bits) has a maximum of $448$ and is used for weights and activations; E5M2 has a maximum of $57{,}344$ and a coarser mantissa and is used for gradients. With epsilons of $2^{-3}$ and $2^{-2}$ the precision is tiny.",
          String.raw`The range is too narrow for a single global scale, so each tensor (or block of values) gets its own scale factor chosen from its recent maximum magnitude, with accumulation in higher precision. The reasoning is the same as loss scaling: move the values into the representable window $[\text{min normal},\text{max}]$ while avoiding overflow, only with scales chosen per tensor rather than one for the whole loss.`
        ]
      }
    ],
    pitfalls: "Interviewers want the bit layouts and the consequences: fp16 trades range for precision (max 65504, so exp overflows at about 11.09 and gradients underflow), bf16 trades precision for range (fp32 exponent, 8-bit significand). The classic wrong answers are that bf16 is more precise than fp16 (it is the opposite), that loss scaling changes the learning problem (the gradients are unscaled before the update), that softmax needs the shift only for large inputs (it is also needed for stable log-sum-exp with very negative inputs), and forgetting fp32 accumulation and master weights."
  },
  "iq:pca-via-svd-centering-whitening": {
    kind: "interview",
    difficulty: "Hard",
    topic: "Linear algebra · dimensionality reduction · SVD",
    where: "Typical of data science and ML interviews (Google, Meta, Netflix, quant funds)",
    question: String.raw`Let $X\in\mathbb{R}^{n\times p}$ hold $n$ samples and let $X_c$ be the column-centered matrix. (a) Show that PCA, the eigendecomposition of the sample covariance, is the SVD of $X_c$, and give the principal components, the variances and the explained-variance ratios in terms of the singular values. (b) Show why the Eckart-Young theorem makes the top-$k$ components the best rank-$k$ reconstruction. (c) What goes wrong if you apply the SVD to the uncentered matrix? Demonstrate with $n=1000$ points whose mean is $(10,10)$, with standard deviation $3$ along $(1,-1)/\sqrt2$ and $0.5$ along $(1,1)/\sqrt2$. (d) Define whitening and show it gives identity covariance.`,
    hints: [
      String.raw`The sample covariance is $C=\frac1{n-1}X_c^\top X_c$. If $X_c=U\Sigma V^\top$, substitute and read off the eigendecomposition.`,
      String.raw`For the uncentered matrix use $X=X_c+\mathbf{1}\mu^\top$, with $X_c^\top\mathbf{1}=0$, to expand $X^\top X$.`,
      String.raw`For whitening look for a matrix $W$ with $W C W^\top=I$.`
    ],
    solution: [
      String.raw`(a) With $X_c=U\Sigma V^\top$, $$C=\frac{1}{n-1}X_c^\top X_c=V\,\frac{\Sigma^2}{n-1}\,V^\top.$$ This is an eigendecomposition of $C$: the principal axes are the right singular vectors $v_i$, the variance along $v_i$ is $\lambda_i=\sigma_i^2/(n-1)$, the scores (coordinates of the samples) are $X_cv_i=\sigma_iu_i$, and the explained-variance ratio is $$\text{EVR}_i=\frac{\lambda_i}{\sum_j\lambda_j}=\frac{\sigma_i^2}{\sum_j\sigma_j^2}=\frac{\sigma_i^2}{\|X_c\|_F^2}.$$ Computing the SVD of $X_c$ directly is preferred to forming $C$: forming $X_c^\top X_c$ squares the condition number, so small components lose accuracy.`,
      String.raw`(b) By Eckart-Young, the best rank-$k$ approximation of $X_c$ in the Frobenius norm is $X_k=\sum_{i\le k}\sigma_iu_iv_i^\top=X_cV_kV_k^\top$ with squared error $\sum_{i>k}\sigma_i^2$. Hence PCA minimizes the total squared reconstruction error among all $k$-dimensional linear subspaces and, equivalently, maximizes the retained variance, since $\|X_c\|_F^2=\|X_k\|_F^2+\|X_c-X_k\|_F^2$. The retained fraction is $\sum_{i\le k}\sigma_i^2/\sum_i\sigma_i^2$.`,
      String.raw`Example. The covariance of the data is $\operatorname{diag}(9,0.25)$ in the rotated frame (true values), and the sample gives $\lambda=(8.831,0.258)$, hence $\text{EVR}=(0.9716,0.0284)$ and the first axis $v_1=(-0.708,0.707)$, which is the true direction $(1,-1)/\sqrt2$ up to sign (the sign of a singular vector is arbitrary).`,
      String.raw`(c) Without centering. Write $X=X_c+\mathbf{1}\mu^\top$. Because $X_c^\top\mathbf{1}=0$, $$X^\top X=X_c^\top X_c+n\mu\mu^\top.$$ The uncentered SVD diagonalizes the second-moment matrix, not the covariance: the mean adds a rank-one term of size $n\|\mu\|^2$. Here $\mu=(10.08,9.94)$, so $n\|\mu\|^2\approx2.0\times10^5$, whereas $\|X_c\|_F^2=(n-1)\sum\lambda=9.1\times10^3$. The uncentered SVD gives $\sigma=(447.8,93.9)$ with $\sigma_1^2=2.005\times10^5$, so the first component "explains" $95.8\%$ of the sum of squares, but it is almost the mean direction: $v_1=(-0.712,-0.702)$ is $89.5^\circ$ away from the true first principal axis. The variance of the data along that direction is only $0.259$, against $8.83$ along the true axis.`,
      String.raw`So the first uncentered component is spurious, an artifact of the offset of the cloud from the origin. If the mean were small compared with the spread, the error would be mild: in a second experiment with a rotated cloud (axis at $30^\circ$) and a mean of $(10,10)$ the first uncentered axis was off by $14.1^\circ$ and claimed $99.6\%$ of the sum of squares versus the true $97.5\%$. Always subtract the mean first (and consider standardizing features when units differ, which is PCA on the correlation matrix).`,
      String.raw`(d) Whitening. Define $Z=X_cV\Lambda^{-1/2}$ with $\Lambda=\operatorname{diag}(\lambda_i)$, that is $z=\Lambda^{-1/2}V^\top x_c$. Then $$\operatorname{Cov}(Z)=\Lambda^{-1/2}V^\top\,C\,V\Lambda^{-1/2}=\Lambda^{-1/2}\Lambda\Lambda^{-1/2}=I.$$ The whitened features are uncorrelated with unit variance. The matrix $W=\Lambda^{-1/2}V^\top$ is one of many whitening transforms: $QW$ is also valid for any orthogonal $Q$. The choice $Q=V$ gives ZCA whitening $C^{-1/2}=V\Lambda^{-1/2}V^\top$, the one closest to the original coordinates. In the example both gave an identity covariance matrix to numerical precision.`,
      String.raw`Caveats. Whitening divides by $\sqrt{\lambda_i}$, so directions with tiny variance (noise) are blown up; in practice one uses $(\lambda_i+\epsilon)^{-1/2}$ or discards small components. The directions with $\lambda_i=0$ (when $p>n$ or collinear features) have no inverse square root at all.`
    ],
    answer: String.raw`If $X_c=U\Sigma V^\top$ then $C=V\frac{\Sigma^2}{n-1}V^\top$: the axes are the columns of $V$, the variances are $\sigma_i^2/(n-1)$ and $\text{EVR}_i=\sigma_i^2/\sum_j\sigma_j^2$; the top $k$ give the best rank-$k$ reconstruction (Eckart-Young). Skipping the centering diagonalizes $X^\top X=X_c^\top X_c+n\mu\mu^\top$ instead: in the example the first uncentered axis is $89.5^\circ$ from the true one and carries variance $0.26$ instead of $8.83$. Whitening $z=\Lambda^{-1/2}V^\top x_c$ gives $\operatorname{Cov}(z)=I$.`,
    check: "Simulation with n = 1000, standard deviations 3 and 0.5 along (1,-1)/sqrt2 and (1,1)/sqrt2, mean (10,10). Centered SVD: eigenvalues 8.831 and 0.258, EVR (0.9716, 0.0284), v1 = (-0.7078, 0.7065). Uncentered SVD: sigma = (447.77, 93.93), v1 = (-0.712, -0.702), angle to the true first axis 89.5 degrees, sample variance along that direction 0.259. Sample mean (10.076, 9.935) and sigma1^2 = 200,500 = n |mu|^2 up to the covariance term. The identity X'X = Xc'Xc + n mu mu' held to machine precision. Covariances of the whitened and ZCA outputs were the identity to printed precision. A second experiment with a 30 degree axis gave 14.07 degrees error and a 99.63% share.",
    followups: [
      {
        question: "When $p>n$ how many nonzero principal components can there be, and how do you compute them cheaply for large $p$?",
        answer: [
          String.raw`The centered matrix has rank at most $n-1$, so there are at most $n-1$ nonzero components (centering removes one degree of freedom). The covariance $C$ is $p\times p$ but singular.`,
          String.raw`Do not form $C$ ($O(p^3)$ eigendecomposition). Take a thin SVD of $X_c$ in $O(np\min(n,p))$ time, or use the small Gram matrix $X_cX_c^\top\in\mathbb{R}^{n\times n}$ whose eigenvectors are $u_i$ and then recover $v_i=X_c^\top u_i/\sigma_i$. For only the top $k$ components, use randomized SVD or Lanczos in $O(npk)$.`
        ]
      },
      {
        question: "A dataset has two features, height in meters (standard deviation $0.1$) and weight in grams (standard deviation $10{,}000$). What does PCA on the raw covariance return, and how is it repaired?",
        answer: [
          String.raw`The covariance is dominated by the weight: $\lambda\approx10^8$ against $0.01$, so the first component is almost exactly the weight axis and explains over $99.99\%$ of the variance. This reflects the units, not any structure.`,
          String.raw`Standardize each feature to unit variance first, which means PCA on the correlation matrix. Then the components reflect the correlation between the features; if they are correlated at $0.8$ the eigenvalues are $1\pm0.8=(1.8,0.2)$ and the first component has $90\%$ of the variance and direction $(1,1)/\sqrt2$.`
        ]
      }
    ],
    pitfalls: "Interviewers expect the link between the singular values and the covariance eigenvalues including the factor n - 1, the SVD route for numerical stability, and the centering identity X'X = Xc'Xc + n mu mu'. A frequent error is to claim that uncentered PCA only shifts the results; the first component then points toward the mean. Other mistakes: confusing the principal axes (V) with the scores (U Sigma), forgetting that the sign of a component is arbitrary, and forgetting that whitening is unique only up to a rotation and amplifies noise directions."
  },
  "iq:gradient-descent-quadratic-momentum": {
    kind: "interview",
    difficulty: "Hardest",
    topic: "Optimization · convergence rates · spectral analysis",
    where: "Typical of ML research and optimization interviews (DeepMind, OpenAI, Google Brain, Jane Street)",
    question: String.raw`Let $f(x)=\frac12x^\top Ax$ with $A$ symmetric positive definite and eigenvalues in $[\mu,L]$, $\kappa=L/\mu$. (a) For gradient descent $x_{k+1}=x_k-\eta\nabla f(x_k)$ find the range of stable $\eta$ and the error contraction factor. (b) Find the optimal fixed step and show that the best rate is $(\kappa-1)/(\kappa+1)$. (c) For heavy-ball momentum $x_{k+1}=x_k-\alpha\nabla f(x_k)+\beta(x_k-x_{k-1})$ derive the per-eigenvalue recurrence, the parameters $\alpha,\beta$ that make all modes decay at the same rate, and that rate. (d) Give numbers for $\kappa=100$ ($\mu=1$, $L=100$): the maximum stable step, the optimal step, and the number of iterations needed to reduce the error by $10^6$ for gradient descent and for heavy ball, and say what changes at $\kappa=10^4$.`,
    hints: [
      String.raw`Diagonalize $A=Q\operatorname{diag}(\lambda_i)Q^\top$: the iteration decouples into scalar recurrences $e_{k+1}=(1-\eta\lambda_i)e_k$ along each eigenvector.`,
      String.raw`The contraction factor is $\rho(\eta)=\max_i|1-\eta\lambda_i|=\max\{|1-\eta\mu|,|1-\eta L|\}$; the best step balances the two extreme eigenvalues, so that $1-\eta\mu=-(1-\eta L)$.`,
      String.raw`For momentum the scalar recurrence is $e_{k+1}=(1+\beta-\alpha\lambda)e_k-\beta e_{k-1}$. Its characteristic polynomial $z^2-(1+\beta-\alpha\lambda)z+\beta$ has root product $\beta$.`
    ],
    solution: [
      String.raw`(a) Along an eigenvector with eigenvalue $\lambda$ the error evolves as $e_{k+1}=(1-\eta\lambda)e_k$. All modes decay iff $|1-\eta\lambda|<1$ for every $\lambda\in[\mu,L]$. The binding constraint is the largest eigenvalue: $1-\eta L>-1$ gives $$0<\eta<\frac{2}{L}.$$ The contraction factor is $\rho(\eta)=\max\{|1-\eta\mu|,|1-\eta L|\}$. For $\eta\le1/L$ every factor is positive and the slowest mode is $1-\eta\mu$; with the common choice $\eta=1/L$ the rate is $1-1/\kappa$.`,
      String.raw`(b) The function $\rho(\eta)$ is the maximum of a decreasing line $1-\eta\mu$ and, for larger steps, an increasing line $\eta L-1$. The minimum is where they cross: $1-\eta\mu=\eta L-1$, so $$\eta^*=\frac{2}{L+\mu},\qquad\rho^*=1-\frac{2\mu}{L+\mu}=\frac{L-\mu}{L+\mu}=\frac{\kappa-1}{\kappa+1}.$$ The extreme modes now contract by the same amount with opposite signs. For $\kappa\gg1$, $\rho^*\approx1-2/\kappa$, so the number of iterations to reduce the error by a factor $\varepsilon$ is $\ln(1/\varepsilon)/(-\ln\rho^*)\approx\frac\kappa2\ln\frac1\varepsilon$, linear in $\kappa$.`,
      String.raw`(c) Heavy ball. Along an eigenvector, $e_{k+1}=(1+\beta-\alpha\lambda)e_k-\beta e_{k-1}$, with characteristic polynomial $z^2-(1+\beta-\alpha\lambda)z+\beta=0$. The product of the roots is $\beta$. If the roots are complex conjugates they have equal modulus $|z|=\sqrt\beta$, whatever $\lambda$ is. The roots are complex iff the discriminant is negative: $(1+\beta-\alpha\lambda)^2<4\beta$, which is $$(1-\sqrt\beta)^2<\alpha\lambda<(1+\sqrt\beta)^2.$$ So if $\alpha$ and $\beta$ are chosen such that the whole interval $\alpha\lambda\in[\alpha\mu,\alpha L]$ fits in that window, every mode decays at the same rate $\sqrt\beta$, independent of $\lambda$. Moreover this is best possible: the window must contain the interval.`,
      String.raw`Fit the window to the spectrum: $\alpha\mu=(1-\sqrt\beta)^2$ and $\alpha L=(1+\sqrt\beta)^2$. Dividing gives $\sqrt\kappa=\frac{1+\sqrt\beta}{1-\sqrt\beta}$, so $$\sqrt\beta=\frac{\sqrt\kappa-1}{\sqrt\kappa+1},\qquad\alpha=\frac{4}{(\sqrt L+\sqrt\mu)^2}.$$ The rate is $\sqrt\beta=\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\approx1-\frac{2}{\sqrt\kappa}$, so the number of iterations is $\approx\frac{\sqrt\kappa}{2}\ln\frac1\varepsilon$: $\kappa$ is replaced by $\sqrt\kappa$. The reason is that the momentum term turns the first-order recurrence into a second-order one in which the modes oscillate rather than creep, and the damping is controlled by $\beta$ rather than by the step.`,
      String.raw`(d) Numbers for $\mu=1$, $L=100$, $\kappa=100$. Maximum stable step $2/L=0.02$. Optimal step $2/101=0.019802$ with $\rho^*=99/101=0.980198$; to reduce the error by $10^6$ we need $\ln10^6/(-\ln0.980198)=13.8155/0.0200=690.8$ iterations. With $\eta=1/L=0.01$ the rate is $0.99$ and $1374.6$ iterations are needed (a factor $2$ more). Heavy ball: $\alpha=4/(10+1)^2=0.033058$, $\beta=(9/11)^2=0.669421$, $\sqrt\beta=9/11=0.818182$, and $13.8155/(-\ln0.818182)=68.8$ iterations: a $10\times$ improvement, which is $\sqrt{\kappa}=10$.`,
      String.raw`Simulation. With two eigenvalues $(1,100)$ and a starting vector of ones: gradient descent with $\eta=2/101$ needed $691$ iterations (theory $690.8$), $\eta=1/L$ needed $1341$ (theory $1375$). With five eigenvalues $(1,3,10,30,100)$: $\eta=2/101$ needed $668$ and $\eta=1/L$ needed $1295$; $\eta=1.98/L$ still converged ($665$ iterations) and $\eta=2.02/L$ diverged (the norm went $2.24\to2700$ in 400 iterations). Heavy ball needed $93$ iterations (two eigenvalues) and $91$ (five eigenvalues), not $68.8$: the iteration matrix has spectral radius exactly $0.818182$, but at the two ends of the spectrum $\alpha\lambda$ sits on the edge of the window, so the roots are double and the error behaves like $k\rho^k$, adding a polynomial prefactor of about $25$ iterations.`,
      String.raw`Scaling. For $\kappa=10^4$: gradient descent needs $\ln10^6/(2/(\kappa+1))=69{,}078$ iterations against $691$ for heavy ball; at $\kappa=10^6$ it is $6.9$ million versus $6{,}908$. Ill-conditioning kills plain gradient descent and momentum makes it tractable. A caveat: this clean optimality is specific to quadratics. For general strongly convex functions the heavy-ball parameters above need not converge (Lessard, Recht and Packard built counterexamples), and Nesterov's accelerated method, with rate about $1-1/\sqrt\kappa$ ($0.9$ at $\kappa=100$), provides the $\sqrt\kappa$ guarantee for all smooth strongly convex functions. Conjugate gradient achieves a similar rate on quadratics without having to know $\mu$ and $L$.`
    ],
    answer: String.raw`Gradient descent is stable iff $0<\eta<2/L$ and contracts by $\max\{|1-\eta\mu|,|1-\eta L|\}$; the optimum $\eta^*=2/(L+\mu)$ gives $\rho^*=(\kappa-1)/(\kappa+1)$, so $\approx\frac\kappa2\ln\frac1\varepsilon$ iterations. Heavy ball with $\alpha=4/(\sqrt L+\sqrt\mu)^2$ and $\beta=\big(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\big)^2$ makes every mode decay at $\sqrt\beta=\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$: iterations scale as $\sqrt\kappa$. For $\kappa=100$: maximum stable step $0.02$, optimal step $0.0198$, rate $0.9802$ ($691$ iterations for $10^{-6}$), heavy ball rate $0.8182$ ($69$ iterations in theory, about $91$ to $93$ in simulation).`,
    check: "Numerical simulation of the iterations on diag(1,100) and on diag(1,3,10,30,100) with a start vector of ones. Two eigenvalues: optimal step 2/101 gives rate 0.980198 and 691 iterations to reduce the norm by 1e6 (theory 690.75); step 1/L gives 1341 (theory 1374.6); heavy ball 93. Five eigenvalues: 668, 1295 and 91 iterations; step 1.98/L converged (665 iterations) and step 2.02/L diverged (norm 2.24 -> about 2700 after 400 iterations). Heavy ball with alpha = 0.033058 and beta = 0.669421 had iteration matrix spectral radius 0.818182 at both extreme eigenvalues; the observed counts exceed the asymptotic 68.85 because of the double-root k rho^k factor. Iteration counts for kappa = 1e4 and 1e6 come from the closed-form rates (69,078 vs 691; 6.9 million vs 6,908).",
    followups: [
      {
        question: String.raw`Neural network training often hovers at a sharpness $\lambda_{\max}(\nabla^2L)\approx2/\eta$, the "edge of stability". How does this relate to part (a)?`,
        answer: [
          String.raw`Locally the loss is approximately quadratic with Hessian $H$, so gradient descent is stable along a direction only if $\eta\lambda<2$. Beyond $\eta\lambda_{\max}=2$ the iterates oscillate with growing amplitude along the top eigenvector, exactly the divergence seen for $\eta=2.02/L$.`,
          String.raw`On neural networks the observation is that full-batch gradient descent does not diverge; instead $\lambda_{\max}$ rises (progressive sharpening) until it reaches $2/\eta$ and then stays there, while the loss decreases non-monotonically. The cubic and higher terms that the quadratic model neglects push the sharpness back down. So $2/\eta$ is both the stability limit and an attractor, which is why learning-rate warmup and a smaller $\eta$ lead to flatter solutions.`
        ]
      },
      {
        question: String.raw`How does a diagonal preconditioner $P$ change the analysis, and what does it do for $A=\operatorname{diag}(1,100)$? How is this related to Adam?`,
        answer: [
          String.raw`Preconditioned gradient descent $x_{k+1}=x_k-\eta P^{-1}\nabla f$ behaves like plain gradient descent on the matrix $P^{-1/2}AP^{-1/2}$, so $\kappa$ becomes $\kappa(P^{-1}A)$. For $A=\operatorname{diag}(1,100)$ and $P=A$ the preconditioned matrix is the identity: $\kappa=1$ and one step with $\eta=1$ reaches the minimum (Newton's method).`,
          String.raw`Adam and RMSProp use a diagonal preconditioner built from running squared gradients, an approximation to a diagonal of the curvature. It helps when ill-conditioning is aligned with the coordinate axes, as in this example, and does nothing when the badly scaled directions are rotated relative to the coordinates, where $\kappa(P^{-1}A)$ can remain large. Conjugate gradient and second-order methods handle the general case.`
        ]
      }
    ],
    pitfalls: "Interviewers want the 2/L limit derived from the largest eigenvalue, the balancing argument for the optimal step (not a memorized formula), and an honest comparison of rates: (kappa - 1)/(kappa + 1) for gradient descent against (sqrt(kappa) - 1)/(sqrt(kappa) + 1) for heavy ball. Common errors: mixing up the rate of the error with the rate of the function value (which squares it), quoting the optimal step as 1/L, claiming that heavy ball with the quadratic-optimal parameters is guaranteed on all convex functions, and ignoring the polynomial prefactor in the double-root case when predicting iteration counts."
  }
});
