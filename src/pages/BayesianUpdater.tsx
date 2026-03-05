import { useState } from 'react';

interface Hypothesis {
  name: string;
  prior: number;
  likelihood: number;
  posterior: number;
}

export function BayesianUpdater() {
  const [hypotheses, setHypotheses] = useState<Hypothesis[]>([
    { name: 'H₁: Fair coin (p=0.5)', prior: 0.5, likelihood: 0.5, posterior: 0.5 },
    { name: 'H₂: Biased coin (p=0.7)', prior: 0.5, likelihood: 0.7, posterior: 0.5 },
  ]);
  const [evidence, setEvidence] = useState('heads');
  const [history, setHistory] = useState<string[]>([]);

  const calculatePosteriors = (hyps: Hypothesis[], newEvidence: string): Hypothesis[] => {
    // Get likelihoods based on evidence
    const updatedHyps = hyps.map(h => ({
      ...h,
      likelihood: newEvidence === 'heads' 
        ? (h.name.includes('0.5') ? 0.5 : h.name.includes('0.7') ? 0.7 : h.name.includes('0.3') ? 0.3 : 0.5)
        : (h.name.includes('0.5') ? 0.5 : h.name.includes('0.7') ? 0.3 : h.name.includes('0.3') ? 0.7 : 0.5)
    }));

    // Calculate P(E) = sum of P(E|H) * P(H)
    const pEvidence = updatedHyps.reduce((sum, h) => sum + h.likelihood * h.prior, 0);

    // Calculate posteriors using Bayes' theorem
    return updatedHyps.map(h => ({
      ...h,
      posterior: (h.likelihood * h.prior) / pEvidence
    }));
  };

  const updateWithEvidence = () => {
    const updated = calculatePosteriors(hypotheses, evidence);
    
    // Set posteriors as new priors for next update
    const withNewPriors = updated.map(h => ({
      ...h,
      prior: h.posterior
    }));
    
    setHypotheses(withNewPriors);
    setHistory([...history, evidence]);
  };

  const reset = () => {
    setHypotheses([
      { name: 'H₁: Fair coin (p=0.5)', prior: 0.5, likelihood: 0.5, posterior: 0.5 },
      { name: 'H₂: Biased coin (p=0.7)', prior: 0.5, likelihood: 0.7, posterior: 0.5 },
    ]);
    setHistory([]);
  };

  const setPrior = (index: number, value: number) => {
    const newHyps = [...hypotheses];
    newHyps[index].prior = value;
    // Normalize other priors
    const otherIndex = index === 0 ? 1 : 0;
    newHyps[otherIndex].prior = 1 - value;
    
    // Recalculate posteriors
    const updated = calculatePosteriors(newHyps, evidence);
    setHypotheses(updated);
  };

  const addMultipleEvidence = (type: 'heads' | 'tails', count: number) => {
    let currentHyps = [...hypotheses];
    const newHistory = [...history];
    
    for (let i = 0; i < count; i++) {
      currentHyps = calculatePosteriors(currentHyps, type);
      currentHyps = currentHyps.map(h => ({ ...h, prior: h.posterior }));
      newHistory.push(type);
    }
    
    setHypotheses(currentHyps);
    setHistory(newHistory);
  };

  const headsCount = history.filter(h => h === 'heads').length;
  const tailsCount = history.filter(h => h === 'tails').length;

  return (
    <div>
      <div className="page-header">
        <h1>🎯 Bayesian Updater</h1>
        <p>See how beliefs update with new evidence using Bayes' theorem</p>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>📐</span>
          <h2>Bayes' Theorem</h2>
        </div>
        <div className="formula" style={{ textAlign: 'center', fontSize: '1.25rem' }}>
          P(H|E) = P(E|H) × P(H) / P(E)
        </div>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>
          <strong>Posterior</strong> = <strong>Likelihood</strong> × <strong>Prior</strong> / <strong>Evidence</strong>
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>🪙</span>
          <h2>Scenario: Which Coin?</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          You have two coins: a fair coin (50% heads) and a biased coin (70% heads). 
          Someone picks one at random and starts flipping. Can you figure out which coin it is?
        </p>
      </div>

      <div className="bayesian-grid">
        <div className="card">
          <div className="card-header">
            <span style={{ fontSize: '1.5rem' }}>📊</span>
            <h3>Current Beliefs</h3>
          </div>
          
          {hypotheses.map((h, i) => (
            <div key={i} style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>{h.name}</strong>
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  {(h.prior * 100).toFixed(1)}%
                </span>
              </div>
              <div className="probability-bar">
                <div 
                  className="probability-fill" 
                  style={{ 
                    width: `${h.prior * 100}%`,
                    background: i === 0 ? 'var(--primary)' : 'var(--secondary)'
                  }} 
                />
              </div>
            </div>
          ))}

          <div className="input-group" style={{ marginTop: '1.5rem' }}>
            <label>Adjust Prior for H₁ (Fair Coin)</label>
            <input 
              type="range" 
              min="0.01" 
              max="0.99" 
              step="0.01"
              value={hypotheses[0].prior}
              onChange={(e) => setPrior(0, Number(e.target.value))}
            />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span style={{ fontSize: '1.5rem' }}>🔬</span>
            <h3>Add Evidence</h3>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <button 
              className={`btn ${evidence === 'heads' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setEvidence('heads')}
            >
              🪙 Heads
            </button>
            <button 
              className={`btn ${evidence === 'tails' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setEvidence('tails')}
            >
              ⭕ Tails
            </button>
          </div>

          <button className="btn btn-success" onClick={updateWithEvidence} style={{ width: '100%', marginBottom: '1rem' }}>
            + Add Single Observation
          </button>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => addMultipleEvidence('heads', 5)}>
              +5 Heads
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => addMultipleEvidence('tails', 5)}>
              +5 Tails
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => addMultipleEvidence('heads', 10)}>
              +10 Heads
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => addMultipleEvidence('tails', 10)}>
              +10 Tails
            </button>
          </div>

          <button 
            className="btn btn-secondary" 
            onClick={reset} 
            style={{ width: '100%', marginTop: '1rem' }}
          >
            🔄 Reset
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>📜</span>
          <h2>Evidence History</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{history.length}</div>
            <div className="stat-label">Total Flips</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{headsCount}</div>
            <div className="stat-label">Heads</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{tailsCount}</div>
            <div className="stat-label">Tails</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {history.length > 0 ? (headsCount / history.length * 100).toFixed(1) + '%' : '-'}
            </div>
            <div className="stat-label">Heads Rate</div>
          </div>
        </div>

        {history.length > 0 && (
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.25rem',
            padding: '1rem',
            background: 'var(--surface-light)',
            borderRadius: '0.5rem',
            maxHeight: '150px',
            overflowY: 'auto'
          }}>
            {history.map((h, i) => (
              <span 
                key={i} 
                style={{ 
                  fontSize: '1.25rem',
                  opacity: 0.8
                }}
              >
                {h === 'heads' ? '🪙' : '⭕'}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>🧮</span>
          <h2>The Math Behind It</h2>
        </div>
        
        <div style={{ color: 'var(--text-muted)', lineHeight: 2 }}>
          <p><strong>When we observe HEADS:</strong></p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li>P(Heads | Fair) = 0.5</li>
            <li>P(Heads | Biased) = 0.7</li>
            <li>The biased coin is more likely to have produced this outcome</li>
            <li>So our belief shifts toward the biased coin hypothesis</li>
          </ul>
          
          <p><strong>When we observe TAILS:</strong></p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li>P(Tails | Fair) = 0.5</li>
            <li>P(Tails | Biased) = 0.3</li>
            <li>The fair coin is more likely to have produced this outcome</li>
            <li>So our belief shifts toward the fair coin hypothesis</li>
          </ul>

          <p><strong>Quant Application:</strong></p>
          <ul style={{ paddingLeft: '1.5rem' }}>
            <li>Replace coins with trading strategies or market regimes</li>
            <li>Prior = your initial belief about which regime the market is in</li>
            <li>Evidence = observed returns, volatility, correlations</li>
            <li>Posterior = updated belief that informs position sizing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
