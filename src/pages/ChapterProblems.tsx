import { useState } from 'react';

type Chapter = 1 | 2 | 3 | 4 | 5 | 6;

interface Problem {
  id: string;
  title: string;
  description: string;
  interactive?: React.ReactNode;
  solution: string;
}

export function ChapterProblems() {
  const [selectedChapter, setSelectedChapter] = useState<Chapter>(1);
  const [expandedProblems, setExpandedProblems] = useState<Set<string>>(new Set());

  const toggleSolution = (id: string) => {
    const newExpanded = new Set(expandedProblems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedProblems(newExpanded);
  };

  const chapters: Record<Chapter, { title: string; problems: Problem[] }> = {
    1: {
      title: "Probability and Counting",
      problems: [
        {
          id: "1.1",
          title: "Birthday Problem",
          description: "In a room of n people, what's the probability that at least two share a birthday? (Assume 365 days, uniform distribution)",
          interactive: <BirthdayProblem />,
          solution: "P(at least 2 share) = 1 - P(all different) = 1 - (365/365)(364/365)(363/365)...\n\nFor n=23, P ≈ 50.7%. This counterintuitive result shows how quickly collision probabilities grow."
        },
        {
          id: "1.2",
          title: "Counting Poker Hands",
          description: "How many 5-card poker hands contain exactly one pair?",
          interactive: <PokerHandCounter />,
          solution: "Choose the pair rank: C(13,1) = 13\nChoose 2 suits for pair: C(4,2) = 6\nChoose 3 other ranks: C(12,3) = 220\nChoose suit for each: 4³ = 64\n\nTotal = 13 × 6 × 220 × 64 = 1,098,240\nProbability = 1,098,240 / 2,598,960 ≈ 42.3%"
        },
        {
          id: "1.3",
          title: "Permutations vs Combinations",
          description: "Calculate permutations P(n,k) and combinations C(n,k) for various values.",
          interactive: <PermutationCalculator />,
          solution: "P(n,k) = n!/(n-k)! (order matters)\nC(n,k) = n!/(k!(n-k)!) (order doesn't matter)\n\nKey insight: C(n,k) = P(n,k)/k! because we divide out the k! orderings of the same selection."
        },
        {
          id: "1.4",
          title: "De Montmort's Problem (Derangements)",
          description: "If n people randomly grab hats, what's the probability no one gets their own hat?",
          interactive: <DerangementSimulator />,
          solution: "The number of derangements D(n) can be computed as:\nD(n) = n! × Σ((-1)^k / k!) for k=0 to n\n\nAs n→∞, P(derangement) → 1/e ≈ 0.368\n\nRemarkably, this converges very quickly - even for n=4, P ≈ 0.375"
        },
      ]
    },
    2: {
      title: "Conditional Probability",
      problems: [
        {
          id: "2.1",
          title: "Monty Hall Problem",
          description: "You pick door 1. Host opens door 3 (goat). Should you switch to door 2?",
          interactive: <MontyHallSimulator />,
          solution: "ALWAYS SWITCH!\n\nInitially: P(car behind your door) = 1/3\nAfter host reveals: P(car behind other door) = 2/3\n\nThe host's action gives you information - he never opens the car door. Switching wins 2/3 of the time."
        },
        {
          id: "2.2",
          title: "False Positive Puzzle",
          description: "A disease affects 1% of population. A test has 99% sensitivity and 95% specificity. If you test positive, what's P(disease)?",
          interactive: <FalsePositiveCalculator />,
          solution: "Using Bayes' theorem:\nP(D|+) = P(+|D)P(D) / P(+)\n\nP(+) = P(+|D)P(D) + P(+|~D)P(~D)\n     = 0.99×0.01 + 0.05×0.99 = 0.0594\n\nP(D|+) = 0.99×0.01 / 0.0594 ≈ 16.7%\n\nEven with a 99% accurate test, a positive result only means ~17% chance of disease when prevalence is low!"
        },
        {
          id: "2.3",
          title: "Simpson's Paradox",
          description: "How can treatment A be better for men AND women, but worse overall?",
          interactive: <SimpsonParadox />,
          solution: "Simpson's Paradox occurs when aggregated data reverses the trend seen in subgroups.\n\nExample: Treatment A helps 80% of mild cases, 30% of severe cases\nTreatment B helps 70% of mild cases, 20% of severe cases\n\nIf A is given mostly to severe patients and B to mild patients, B's overall rate can exceed A's.\n\nLesson: Always control for confounding variables!"
        },
        {
          id: "2.4",
          title: "Prosecutor's Fallacy",
          description: "DNA match probability is 1 in 1 million. Does this mean 99.9999% chance defendant is guilty?",
          interactive: <ProsecutorFallacy />,
          solution: "NO! This confuses P(match|innocent) with P(innocent|match).\n\nIf the suspect pool is 10 million people:\n- Expected innocent matches: 10\n- P(innocent|match) could be 10/11 ≈ 91%!\n\nBayes' theorem requires considering the prior probability and the full reference population."
        },
      ]
    },
    3: {
      title: "Random Variables",
      problems: [
        {
          id: "3.1",
          title: "Discrete Distributions",
          description: "Visualize PMFs for Binomial, Poisson, and Geometric distributions",
          interactive: <DiscreteDistributions />,
          solution: "Binomial(n,p): Number of successes in n independent Bernoulli trials\nPoisson(λ): Count of events in fixed interval when events occur at rate λ\nGeometric(p): Number of trials until first success\n\nKey relationships:\n- Binomial → Poisson as n→∞, p→0, np=λ\n- Geometric is memoryless: P(X>s+t|X>s) = P(X>t)"
        },
        {
          id: "3.2",
          title: "Binomial Coefficient Patterns",
          description: "Explore Pascal's Triangle and binomial coefficient identities",
          interactive: <PascalTriangle />,
          solution: "Key identities:\n1. C(n,k) = C(n,n-k) (symmetry)\n2. C(n,k) = C(n-1,k-1) + C(n-1,k) (Pascal's rule)\n3. Σ C(n,k) = 2^n (row sum)\n4. Σ (-1)^k C(n,k) = 0 (alternating sum)\n\nThese appear constantly in probability and combinatorics!"
        },
        {
          id: "3.3",
          title: "CDF vs PMF",
          description: "See how the cumulative distribution function relates to the PMF",
          interactive: <CDFvsPMF />,
          solution: "PMF: P(X = x) - probability of exact value\nCDF: F(x) = P(X ≤ x) - cumulative probability\n\nRelationships:\n- CDF is non-decreasing, right-continuous\n- CDF jumps at each value in support\n- Jump size = PMF value at that point\n- P(a < X ≤ b) = F(b) - F(a)"
        },
      ]
    },
    4: {
      title: "Expectation",
      problems: [
        {
          id: "4.1",
          title: "Expected Value Calculator",
          description: "Calculate E[X] for custom discrete distributions",
          interactive: <ExpectationCalculator />,
          solution: "E[X] = Σ x × P(X=x)\n\nKey properties:\n1. E[aX + b] = aE[X] + b (linearity)\n2. E[X + Y] = E[X] + E[Y] (always true!)\n3. E[XY] = E[X]E[Y] only if X,Y independent\n\nLinearity of expectation is incredibly powerful - it works even for dependent variables!"
        },
        {
          id: "4.2",
          title: "St. Petersburg Paradox",
          description: "A coin is flipped until heads. You win $2^n where n is the number of flips. What's fair entry fee?",
          interactive: <StPetersburg />,
          solution: "E[winnings] = Σ (1/2^n) × 2^n = Σ 1 = ∞\n\nThe expected value is infinite, suggesting you should pay any amount to play!\n\nThis paradox led to utility theory - we care about E[U(X)], not E[X].\nWith logarithmic utility, the fair price is finite (~$4)."
        },
        {
          id: "4.3",
          title: "Indicator Random Variables",
          description: "Use indicators to solve counting problems elegantly",
          interactive: <IndicatorDemo />,
          solution: "Indicator I_A = 1 if A occurs, 0 otherwise\n\nKey insight: E[I_A] = P(A)\n\nExample: Expected matching socks when picking 2 from n pairs:\nLet I_i = 1 if pair i is complete\nE[complete pairs] = Σ E[I_i] = n × P(both socks from same pair)\n                  = n × C(2,2)/C(2n,2) = n/(2n-1)"
        },
      ]
    },
    5: {
      title: "Continuous Random Variables",
      problems: [
        {
          id: "5.1",
          title: "Normal Distribution Explorer",
          description: "Visualize the Gaussian distribution and the 68-95-99.7 rule",
          interactive: <NormalDistribution />,
          solution: "For X ~ N(μ, σ²):\n- 68% within 1σ of mean\n- 95% within 2σ of mean\n- 99.7% within 3σ of mean\n\nThe normal distribution is ubiquitous due to the Central Limit Theorem: sum of many independent random variables → normal."
        },
        {
          id: "5.2",
          title: "Uniform to Any Distribution",
          description: "Transform U(0,1) into other distributions using inverse CDF",
          interactive: <InverseCDFTransform />,
          solution: "If U ~ Uniform(0,1) and F is a CDF, then X = F^(-1)(U) has distribution F.\n\nExamples:\n- Exponential: X = -ln(U)/λ\n- Pareto: X = (1-U)^(-1/α)\n\nThis is how random number generators create any distribution from uniform random numbers!"
        },
        {
          id: "5.3",
          title: "Exponential Distribution",
          description: "Explore the memoryless property of exponential distributions",
          interactive: <ExponentialDemo />,
          solution: "For X ~ Exp(λ):\nP(X > s+t | X > s) = P(X > t)\n\nThe 'waiting time' doesn't depend on how long you've already waited!\n\nApplications:\n- Time between trades\n- Component failure times\n- Radioactive decay"
        },
      ]
    },
    6: {
      title: "Moments",
      problems: [
        {
          id: "6.1",
          title: "Variance Calculator",
          description: "Compute variance using both definitions: E[(X-μ)²] and E[X²] - E[X]²",
          interactive: <VarianceCalculator />,
          solution: "Two equivalent formulas:\nVar(X) = E[(X - μ)²] (definition)\nVar(X) = E[X²] - E[X]² (computational)\n\nProperties:\n- Var(aX + b) = a²Var(X)\n- Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y)\n- If independent: Var(X + Y) = Var(X) + Var(Y)"
        },
        {
          id: "6.2",
          title: "Covariance & Correlation",
          description: "Visualize the relationship between two random variables",
          interactive: <CovarianceDemo />,
          solution: "Cov(X,Y) = E[(X-μ_X)(Y-μ_Y)] = E[XY] - E[X]E[Y]\n\nCorrelation: ρ = Cov(X,Y) / (σ_X × σ_Y)\n\nKey properties:\n- -1 ≤ ρ ≤ 1\n- ρ = ±1 iff Y = aX + b (perfect linear relationship)\n- ρ = 0 doesn't imply independence!\n- Uncorrelated ≠ Independent (but reverse is true)"
        },
        {
          id: "6.3",
          title: "Moment Generating Functions",
          description: "See how MGFs encode all moments of a distribution",
          interactive: <MGFDemo />,
          solution: "M_X(t) = E[e^(tX)]\n\nKey property: E[X^n] = M^(n)(0) (n-th derivative at t=0)\n\nMGF uniquely determines the distribution.\n\nFor sums of independent RVs:\nM_{X+Y}(t) = M_X(t) × M_Y(t)\n\nThis makes MGFs powerful for proving CLT and finding distributions of sums."
        },
      ]
    },
  };

  return (
    <div>
      <div className="page-header">
        <h1>✏️ Chapter Problems</h1>
        <p>Interactive examples from Blitzstein & Hwang, Chapters 1-6</p>
      </div>

      <div className="chapter-tabs">
        {([1, 2, 3, 4, 5, 6] as Chapter[]).map(ch => (
          <button
            key={ch}
            className={`chapter-tab ${selectedChapter === ch ? 'active' : ''}`}
            onClick={() => setSelectedChapter(ch)}
          >
            Ch {ch}: {chapters[ch].title.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>📖</span>
          <h2>Chapter {selectedChapter}: {chapters[selectedChapter].title}</h2>
        </div>

        {chapters[selectedChapter].problems.map(problem => (
          <div key={problem.id} className="problem-card card" style={{ background: 'var(--surface-light)' }}>
            <div className="problem-header">
              <div>
                <span className="problem-number">Problem {problem.id}</span>
                <h3 style={{ marginTop: '0.25rem' }}>{problem.title}</h3>
              </div>
            </div>
            
            <p className="problem-text">{problem.description}</p>
            
            {problem.interactive && (
              <div className="interactive-demo">
                {problem.interactive}
              </div>
            )}
            
            <div 
              className="solution-toggle"
              onClick={() => toggleSolution(problem.id)}
            >
              {expandedProblems.has(problem.id) ? '▼ Hide Solution' : '▶ Show Solution'}
            </div>
            
            {expandedProblems.has(problem.id) && (
              <div className="solution-content">
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', margin: 0 }}>
                  {problem.solution}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Interactive Components

function BirthdayProblem() {
  const [n, setN] = useState(23);
  
  const calculateProbability = (people: number): number => {
    let prob = 1;
    for (let i = 0; i < people; i++) {
      prob *= (365 - i) / 365;
    }
    return 1 - prob;
  };
  
  const prob = calculateProbability(n);
  
  return (
    <div>
      <div className="input-group">
        <label>Number of people: {n}</label>
        <input 
          type="range" 
          min="2" 
          max="100" 
          value={n} 
          onChange={(e) => setN(Number(e.target.value))}
        />
      </div>
      <div className="demo-output">
        <strong>P(at least 2 share birthday):</strong> {(prob * 100).toFixed(2)}%
        <div className="probability-bar" style={{ marginTop: '0.5rem' }}>
          <div className="probability-fill" style={{ width: `${prob * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

function PokerHandCounter() {
  const [handType, setHandType] = useState('pair');
  
  const hands: Record<string, { count: number; probability: number }> = {
    'pair': { count: 1098240, probability: 42.26 },
    'two_pair': { count: 123552, probability: 4.75 },
    'three_kind': { count: 54912, probability: 2.11 },
    'straight': { count: 10200, probability: 0.39 },
    'flush': { count: 5108, probability: 0.20 },
    'full_house': { count: 3744, probability: 0.14 },
    'four_kind': { count: 624, probability: 0.024 },
    'straight_flush': { count: 40, probability: 0.0015 },
  };
  
  const selected = hands[handType];
  
  return (
    <div>
      <div className="demo-controls">
        {Object.entries(hands).map(([key]) => (
          <button 
            key={key}
            className={`btn btn-sm ${handType === key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setHandType(key)}
          >
            {key.replace('_', ' ')}
          </button>
        ))}
      </div>
      <div className="demo-output">
        <strong>Count:</strong> {selected.count.toLocaleString()} hands<br />
        <strong>Probability:</strong> {selected.probability}%
      </div>
    </div>
  );
}

function PermutationCalculator() {
  const [n, setN] = useState(5);
  const [k, setK] = useState(3);
  
  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    return num * factorial(num - 1);
  };
  
  const permutation = factorial(n) / factorial(n - k);
  const combination = factorial(n) / (factorial(k) * factorial(n - k));
  
  return (
    <div>
      <div className="input-row">
        <div className="input-group">
          <label>n = {n}</label>
          <input type="range" min="1" max="20" value={n} onChange={(e) => {
            const newN = Number(e.target.value);
            setN(newN);
            if (k > newN) setK(newN);
          }} />
        </div>
        <div className="input-group">
          <label>k = {k}</label>
          <input type="range" min="0" max={n} value={k} onChange={(e) => setK(Number(e.target.value))} />
        </div>
      </div>
      <div className="demo-output">
        <strong>P({n},{k}) = {permutation.toLocaleString()}</strong> (permutations)<br />
        <strong>C({n},{k}) = {combination.toLocaleString()}</strong> (combinations)
      </div>
    </div>
  );
}

function DerangementSimulator() {
  const [n, setN] = useState(5);
  const [simResult, setSimResult] = useState<number | null>(null);
  
  const derangementCount = (num: number): number => {
    if (num === 0) return 1;
    if (num === 1) return 0;
    let sum = 0;
    for (let k = 0; k <= num; k++) {
      sum += Math.pow(-1, k) / factorial(k);
    }
    return Math.round(factorial(num) * sum);
  };
  
  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    return num * factorial(num - 1);
  };
  
  const simulate = () => {
    let derangements = 0;
    const trials = 10000;
    
    for (let t = 0; t < trials; t++) {
      const arr = Array.from({ length: n }, (_, i) => i);
      // Fisher-Yates shuffle
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      // Check if derangement
      if (arr.every((val, idx) => val !== idx)) {
        derangements++;
      }
    }
    
    setSimResult(derangements / trials);
  };
  
  const exactProb = derangementCount(n) / factorial(n);
  
  return (
    <div>
      <div className="input-group">
        <label>n = {n}</label>
        <input type="range" min="2" max="10" value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <button className="btn btn-primary btn-sm" onClick={simulate}>
        Run 10,000 Simulations
      </button>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Exact P(derangement):</strong> {(exactProb * 100).toFixed(4)}%<br />
        {simResult !== null && (
          <><strong>Simulated:</strong> {(simResult * 100).toFixed(2)}%<br /></>
        )}
        <strong>1/e ≈</strong> {(1/Math.E * 100).toFixed(4)}% (limit as n→∞)
      </div>
    </div>
  );
}

function MontyHallSimulator() {
  const [results, setResults] = useState({ stayWins: 0, switchWins: 0, total: 0 });
  
  const simulate = (count: number) => {
    let stayWins = 0;
    let switchWins = 0;
    
    for (let i = 0; i < count; i++) {
      const car = Math.floor(Math.random() * 3);
      const pick = Math.floor(Math.random() * 3);
      
      // Host opens a door with a goat (not picked, not car)
      // If stay wins, switch loses and vice versa
      if (pick === car) {
        stayWins++;
      } else {
        switchWins++;
      }
    }
    
    setResults(prev => ({
      stayWins: prev.stayWins + stayWins,
      switchWins: prev.switchWins + switchWins,
      total: prev.total + count
    }));
  };
  
  return (
    <div>
      <div className="demo-controls">
        <button className="btn btn-primary btn-sm" onClick={() => simulate(1)}>+1 Game</button>
        <button className="btn btn-secondary btn-sm" onClick={() => simulate(100)}>+100 Games</button>
        <button className="btn btn-secondary btn-sm" onClick={() => simulate(1000)}>+1000 Games</button>
        <button className="btn btn-secondary btn-sm" onClick={() => setResults({ stayWins: 0, switchWins: 0, total: 0 })}>Reset</button>
      </div>
      <div className="demo-output">
        <strong>Games played:</strong> {results.total}<br />
        <strong>Stay wins:</strong> {results.stayWins} ({results.total > 0 ? (results.stayWins/results.total*100).toFixed(1) : 0}%)<br />
        <strong>Switch wins:</strong> {results.switchWins} ({results.total > 0 ? (results.switchWins/results.total*100).toFixed(1) : 0}%)
      </div>
    </div>
  );
}

function FalsePositiveCalculator() {
  const [prevalence, setPrevalence] = useState(1);
  const [sensitivity, setSensitivity] = useState(99);
  const [specificity, setSpecificity] = useState(95);
  
  const pDisease = prevalence / 100;
  const pPosGivenDisease = sensitivity / 100;
  const pNegGivenHealthy = specificity / 100;
  const pPosGivenHealthy = 1 - pNegGivenHealthy;
  
  const pPos = pPosGivenDisease * pDisease + pPosGivenHealthy * (1 - pDisease);
  const pDiseaseGivenPos = (pPosGivenDisease * pDisease) / pPos;
  
  return (
    <div>
      <div className="input-row">
        <div className="input-group">
          <label>Prevalence: {prevalence}%</label>
          <input type="range" min="0.1" max="50" step="0.1" value={prevalence} onChange={(e) => setPrevalence(Number(e.target.value))} />
        </div>
        <div className="input-group">
          <label>Sensitivity: {sensitivity}%</label>
          <input type="range" min="50" max="100" value={sensitivity} onChange={(e) => setSensitivity(Number(e.target.value))} />
        </div>
        <div className="input-group">
          <label>Specificity: {specificity}%</label>
          <input type="range" min="50" max="100" value={specificity} onChange={(e) => setSpecificity(Number(e.target.value))} />
        </div>
      </div>
      <div className="demo-output">
        <strong>P(Disease | Positive Test):</strong> {(pDiseaseGivenPos * 100).toFixed(2)}%
        <div className="probability-bar" style={{ marginTop: '0.5rem' }}>
          <div className="probability-fill" style={{ width: `${pDiseaseGivenPos * 100}%`, background: pDiseaseGivenPos < 0.5 ? 'var(--warning)' : 'var(--success)' }} />
        </div>
      </div>
    </div>
  );
}

// Placeholder components for remaining interactives
function SimpsonParadox() {
  return <div className="demo-output">Interactive Simpson's Paradox demo - shows how aggregate trends can reverse subgroup trends.</div>;
}

function ProsecutorFallacy() {
  const [population, setPopulation] = useState(1000000);
  const matchRate = 1 / 1000000;
  const expectedMatches = population * matchRate;
  const pInnocent = expectedMatches / (expectedMatches + 1);
  
  return (
    <div>
      <div className="input-group">
        <label>Suspect Population: {population.toLocaleString()}</label>
        <input type="range" min="100000" max="100000000" step="100000" value={population} 
          onChange={(e) => setPopulation(Number(e.target.value))} />
      </div>
      <div className="demo-output">
        <strong>DNA match rate:</strong> 1 in 1,000,000<br />
        <strong>Expected innocent matches:</strong> {expectedMatches.toFixed(1)}<br />
        <strong>P(innocent | match):</strong> {(pInnocent * 100).toFixed(1)}%
      </div>
    </div>
  );
}

function DiscreteDistributions() {
  const [dist, setDist] = useState<'binomial' | 'poisson' | 'geometric'>('binomial');
  const [n, setN] = useState(20);
  const [p, setP] = useState(0.5);
  const [lambda, setLambda] = useState(5);
  
  return (
    <div>
      <div className="demo-controls">
        <button className={`btn btn-sm ${dist === 'binomial' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setDist('binomial')}>Binomial</button>
        <button className={`btn btn-sm ${dist === 'poisson' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setDist('poisson')}>Poisson</button>
        <button className={`btn btn-sm ${dist === 'geometric' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setDist('geometric')}>Geometric</button>
      </div>
      {dist === 'binomial' && (
        <div className="input-row">
          <div className="input-group">
            <label>n = {n}</label>
            <input type="range" min="1" max="50" value={n} onChange={(e) => setN(Number(e.target.value))} />
          </div>
          <div className="input-group">
            <label>p = {p}</label>
            <input type="range" min="0.1" max="0.9" step="0.1" value={p} onChange={(e) => setP(Number(e.target.value))} />
          </div>
        </div>
      )}
      {dist === 'poisson' && (
        <div className="input-group">
          <label>λ = {lambda}</label>
          <input type="range" min="1" max="20" value={lambda} onChange={(e) => setLambda(Number(e.target.value))} />
        </div>
      )}
      <div className="demo-output">
        {dist === 'binomial' && <><strong>E[X] = np = {(n * p).toFixed(1)}</strong>, <strong>Var(X) = np(1-p) = {(n * p * (1-p)).toFixed(2)}</strong></>}
        {dist === 'poisson' && <><strong>E[X] = λ = {lambda}</strong>, <strong>Var(X) = λ = {lambda}</strong></>}
        {dist === 'geometric' && <><strong>E[X] = 1/p = {(1/p).toFixed(2)}</strong>, <strong>Var(X) = (1-p)/p² = {((1-p)/(p*p)).toFixed(2)}</strong></>}
      </div>
    </div>
  );
}

function PascalTriangle() {
  const rows = 8;
  const triangle: number[][] = [];
  
  for (let i = 0; i < rows; i++) {
    triangle[i] = [];
    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) {
        triangle[i][j] = 1;
      } else {
        triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j];
      }
    }
  }
  
  return (
    <div className="demo-output" style={{ textAlign: 'center' }}>
      {triangle.map((row, i) => (
        <div key={i} style={{ marginBottom: '0.25rem' }}>
          {row.map((val, j) => (
            <span key={j} style={{ 
              display: 'inline-block', 
              width: '40px', 
              color: 'var(--primary)',
              fontWeight: 500
            }}>
              {val}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function CDFvsPMF() {
  return <div className="demo-output">Interactive CDF/PMF comparison - shows step function nature of discrete CDFs</div>;
}

function ExpectationCalculator() {
  const values = [1, 2, 3, 4, 5, 6];
  const probs = [1/6, 1/6, 1/6, 1/6, 1/6, 1/6];
  
  const ev = values.reduce((sum, v, i) => sum + v * probs[i], 0);
  const ev2 = values.reduce((sum, v, i) => sum + v * v * probs[i], 0);
  const variance = ev2 - ev * ev;
  
  return (
    <div className="demo-output">
      <strong>Distribution:</strong> Fair 6-sided die<br />
      <strong>E[X] = {ev.toFixed(2)}</strong><br />
      <strong>E[X²] = {ev2.toFixed(2)}</strong><br />
      <strong>Var(X) = E[X²] - E[X]² = {variance.toFixed(2)}</strong>
    </div>
  );
}

function StPetersburg() {
  const [games, setGames] = useState<number[]>([]);
  
  const playGame = () => {
    let flips = 1;
    while (Math.random() < 0.5) flips++;
    const winnings = Math.pow(2, flips);
    setGames(prev => [...prev, winnings]);
  };
  
  const avgWinnings = games.length > 0 ? games.reduce((a, b) => a + b, 0) / games.length : 0;
  
  return (
    <div>
      <button className="btn btn-primary btn-sm" onClick={playGame}>Play Game</button>
      <button className="btn btn-secondary btn-sm" onClick={() => { for(let i = 0; i < 100; i++) playGame(); }} style={{ marginLeft: '0.5rem' }}>+100 Games</button>
      <button className="btn btn-secondary btn-sm" onClick={() => setGames([])} style={{ marginLeft: '0.5rem' }}>Reset</button>
      <div className="demo-output" style={{ marginTop: '1rem' }}>
        <strong>Games played:</strong> {games.length}<br />
        <strong>Average winnings:</strong> ${avgWinnings.toFixed(2)}<br />
        {games.length > 0 && <><strong>Last win:</strong> ${games[games.length - 1]}<br /></>}
        <strong>Theoretical E[X]:</strong> ∞
      </div>
    </div>
  );
}

function IndicatorDemo() {
  return <div className="demo-output">Indicator random variables simplify expected value calculations by converting counting to probability.</div>;
}

function NormalDistribution() {
  const [mean, setMean] = useState(0);
  const [std, setStd] = useState(1);
  
  return (
    <div>
      <div className="input-row">
        <div className="input-group">
          <label>μ = {mean}</label>
          <input type="range" min="-5" max="5" step="0.5" value={mean} onChange={(e) => setMean(Number(e.target.value))} />
        </div>
        <div className="input-group">
          <label>σ = {std}</label>
          <input type="range" min="0.5" max="3" step="0.1" value={std} onChange={(e) => setStd(Number(e.target.value))} />
        </div>
      </div>
      <div className="demo-output">
        <strong>68% interval:</strong> [{(mean - std).toFixed(1)}, {(mean + std).toFixed(1)}]<br />
        <strong>95% interval:</strong> [{(mean - 2*std).toFixed(1)}, {(mean + 2*std).toFixed(1)}]<br />
        <strong>99.7% interval:</strong> [{(mean - 3*std).toFixed(1)}, {(mean + 3*std).toFixed(1)}]
      </div>
    </div>
  );
}

function InverseCDFTransform() {
  return <div className="demo-output">Transform U(0,1) → Exp(λ): X = -ln(U)/λ<br />Transform U(0,1) → Any F: X = F⁻¹(U)</div>;
}

function ExponentialDemo() {
  const [lambda, setLambda] = useState(1);
  
  return (
    <div>
      <div className="input-group">
        <label>λ = {lambda}</label>
        <input type="range" min="0.1" max="5" step="0.1" value={lambda} onChange={(e) => setLambda(Number(e.target.value))} />
      </div>
      <div className="demo-output">
        <strong>E[X] = 1/λ = {(1/lambda).toFixed(2)}</strong><br />
        <strong>Var(X) = 1/λ² = {(1/(lambda*lambda)).toFixed(2)}</strong><br />
        <strong>Memoryless:</strong> P(X {'>'} s+t | X {'>'} s) = P(X {'>'} t)
      </div>
    </div>
  );
}

function VarianceCalculator() {
  const [n, setN] = useState(6);
  const mean = (n + 1) / 2;
  const variance = (n * n - 1) / 12;
  
  return (
    <div>
      <div className="input-group">
        <label>Die sides: {n}</label>
        <input type="range" min="2" max="20" value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <div className="demo-output">
        <strong>E[X] = {mean.toFixed(2)}</strong><br />
        <strong>Var(X) = {variance.toFixed(2)}</strong><br />
        <strong>σ = {Math.sqrt(variance).toFixed(2)}</strong>
      </div>
    </div>
  );
}

function CovarianceDemo() {
  return <div className="demo-output">Correlation ρ ranges from -1 (perfect negative) to +1 (perfect positive).<br />ρ = 0 means uncorrelated (but not necessarily independent!)</div>;
}

function MGFDemo() {
  return (
    <div className="demo-output">
      MGF M(t) = E[e^(tX)] encodes all moments.<br />
      E[X^n] = M^(n)(0)<br />
      For independent X, Y: M_&#123;X+Y&#125;(t) = M_X(t) × M_Y(t)
    </div>
  );
}
