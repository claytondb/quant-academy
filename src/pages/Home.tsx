interface HomeProps {
  onNavigate: (page: any) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      <div className="page-header">
        <h1>Welcome to Quant Academy</h1>
        <p>Your journey to becoming a skilled quantitative investor starts here</p>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>🎯</span>
          <h2>Level 1: Probability Foundations</h2>
        </div>
        <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
          Master the mathematical foundations that underpin all quantitative finance. 
          Probability theory is the language of uncertainty, and understanding it deeply 
          is essential for modeling financial markets.
        </p>

        <h3 style={{ marginBottom: '1rem' }}>📚 Reading Material</h3>
        <div 
          className="card activity-card" 
          style={{ background: 'var(--surface-light)' }}
          onClick={() => onNavigate('level1-reading')}
        >
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '2rem' }}>📖</span>
            <div>
              <h4>Introduction to Probability</h4>
              <p style={{ fontSize: '0.875rem' }}>Blitzstein & Hwang (Harvard)</p>
            </div>
          </div>
        </div>

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>🔬 Interactive Activities</h3>
        <div className="activities-grid">
          <div className="card activity-card" onClick={() => onNavigate('problems')}>
            <div className="activity-icon">✏️</div>
            <h3>Chapter Problems</h3>
            <p>Interactive examples from Chapters 1-6 with solutions and visualizations</p>
          </div>

          <div className="card activity-card" onClick={() => onNavigate('coin-flip')}>
            <div className="activity-icon">🪙</div>
            <h3>Law of Large Numbers</h3>
            <p>Simulate 10,000 coin flips and watch convergence in real-time</p>
          </div>

          <div className="card activity-card" onClick={() => onNavigate('bayesian')}>
            <div className="activity-icon">🎯</div>
            <h3>Bayesian Updater</h3>
            <p>Build intuition for Bayes' theorem with interactive prior/posterior updates</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ opacity: 0.6 }}>
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>🔒</span>
          <h2>Level 2: Statistical Inference (Coming Soon)</h2>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>
          Hypothesis testing, confidence intervals, regression analysis, and time series fundamentals.
        </p>
      </div>

      <div className="card" style={{ opacity: 0.6 }}>
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>🔒</span>
          <h2>Level 3: Quantitative Finance (Coming Soon)</h2>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>
          Portfolio theory, risk models, derivatives pricing, and factor investing.
        </p>
      </div>
    </div>
  );
}
