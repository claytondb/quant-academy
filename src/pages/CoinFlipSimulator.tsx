import { useState, useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface FlipResult {
  flipNumber: number;
  headsCount: number;
  proportion: number;
}

export function CoinFlipSimulator() {
  const [results, setResults] = useState<FlipResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(50); // flips per frame
  const [totalFlips, setTotalFlips] = useState(10000);
  const [probability, setProbability] = useState(0.5); // fair coin
  const animationRef = useRef<number | null>(null);
  const currentFlipRef = useRef(0);
  const headsCountRef = useRef(0);

  const startSimulation = () => {
    // Reset
    setResults([]);
    currentFlipRef.current = 0;
    headsCountRef.current = 0;
    setIsRunning(true);
  };

  const stopSimulation = () => {
    setIsRunning(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const runInstant = () => {
    const newResults: FlipResult[] = [];
    let heads = 0;
    
    for (let i = 1; i <= totalFlips; i++) {
      if (Math.random() < probability) heads++;
      
      // Sample at logarithmic intervals + end
      if (i <= 100 || i % 100 === 0 || i === totalFlips) {
        newResults.push({
          flipNumber: i,
          headsCount: heads,
          proportion: heads / i
        });
      }
    }
    
    setResults(newResults);
  };

  useEffect(() => {
    if (!isRunning) return;

    const animate = () => {
      const newResults: FlipResult[] = [...results];
      
      for (let i = 0; i < speed && currentFlipRef.current < totalFlips; i++) {
        currentFlipRef.current++;
        if (Math.random() < probability) headsCountRef.current++;
        
        // Sample more at the start, less frequently later
        const flip = currentFlipRef.current;
        if (flip <= 100 || flip % Math.max(1, Math.floor(flip / 100)) === 0 || flip === totalFlips) {
          newResults.push({
            flipNumber: flip,
            headsCount: headsCountRef.current,
            proportion: headsCountRef.current / flip
          });
        }
      }
      
      setResults(newResults);
      
      if (currentFlipRef.current >= totalFlips) {
        setIsRunning(false);
      } else {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, speed, totalFlips, probability]);

  const lastResult = results[results.length - 1];
  
  const chartData = {
    labels: results.map(r => r.flipNumber),
    datasets: [
      {
        label: 'Proportion of Heads',
        data: results.map(r => r.proportion),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        borderWidth: 2,
        pointRadius: 0,
        fill: true,
      },
      {
        label: 'Expected Value (0.5)',
        data: results.map(() => probability),
        borderColor: '#22c55e',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          text: 'Number of Flips',
          color: '#94a3b8',
        },
        ticks: { color: '#94a3b8' },
        grid: { color: '#334155' },
      },
      y: {
        min: 0,
        max: 1,
        title: {
          display: true,
          text: 'Proportion of Heads',
          color: '#94a3b8',
        },
        ticks: { color: '#94a3b8' },
        grid: { color: '#334155' },
      },
    },
    plugins: {
      legend: {
        labels: { color: '#f1f5f9' },
      },
    },
  };

  return (
    <div>
      <div className="page-header">
        <h1>🪙 Law of Large Numbers</h1>
        <p>Watch probability converge to its expected value as sample size increases</p>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>📊</span>
          <h2>The Law of Large Numbers</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          As the number of independent trials increases, the sample average converges to the 
          expected value. For a fair coin (p = 0.5), the proportion of heads approaches 0.5 
          as we flip more times.
        </p>
        <div className="formula" style={{ textAlign: 'center' }}>
          <strong>Weak Law:</strong> For any ε {'>'} 0, P(|X̄ₙ - μ| {'>'} ε) → 0 as n → ∞
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>⚙️</span>
          <h2>Simulation Controls</h2>
        </div>
        
        <div className="input-row">
          <div className="input-group">
            <label>Total Flips</label>
            <select 
              value={totalFlips} 
              onChange={(e) => setTotalFlips(Number(e.target.value))}
              disabled={isRunning}
            >
              <option value={100}>100</option>
              <option value={1000}>1,000</option>
              <option value={10000}>10,000</option>
              <option value={50000}>50,000</option>
              <option value={100000}>100,000</option>
            </select>
          </div>
          
          <div className="input-group">
            <label>Coin Probability (Heads)</label>
            <input 
              type="range" 
              min="0.1" 
              max="0.9" 
              step="0.05"
              value={probability}
              onChange={(e) => setProbability(Number(e.target.value))}
              disabled={isRunning}
            />
            <span style={{ color: 'var(--text-muted)' }}>{(probability * 100).toFixed(0)}%</span>
          </div>
          
          <div className="input-group">
            <label>Animation Speed</label>
            <select 
              value={speed} 
              onChange={(e) => setSpeed(Number(e.target.value))}
            >
              <option value={10}>Slow</option>
              <option value={50}>Medium</option>
              <option value={200}>Fast</option>
              <option value={1000}>Very Fast</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          {!isRunning ? (
            <>
              <button className="btn btn-primary" onClick={startSimulation}>
                ▶️ Start Animation
              </button>
              <button className="btn btn-secondary" onClick={runInstant}>
                ⚡ Run Instantly
              </button>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={stopSimulation}>
              ⏹️ Stop
            </button>
          )}
        </div>
      </div>

      {results.length > 0 && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{lastResult?.flipNumber.toLocaleString()}</div>
              <div className="stat-label">Total Flips</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{lastResult?.headsCount.toLocaleString()}</div>
              <div className="stat-label">Heads</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {lastResult ? (lastResult.flipNumber - lastResult.headsCount).toLocaleString() : 0}
              </div>
              <div className="stat-label">Tails</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ 
                color: lastResult && Math.abs(lastResult.proportion - probability) < 0.01 
                  ? 'var(--success)' 
                  : 'var(--primary)' 
              }}>
                {lastResult?.proportion.toFixed(4)}
              </div>
              <div className="stat-label">Proportion Heads</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {lastResult ? Math.abs(lastResult.proportion - probability).toFixed(4) : '0'}
              </div>
              <div className="stat-label">Error from {probability}</div>
            </div>
          </div>

          <div className="chart-container" style={{ height: '400px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </>
      )}

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>💡</span>
          <h2>Key Observations</h2>
        </div>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: 2 }}>
          <li><strong>Early volatility:</strong> With few flips, the proportion swings wildly</li>
          <li><strong>Convergence:</strong> As n increases, the proportion stabilizes near the true probability</li>
          <li><strong>Never perfect:</strong> Even with many flips, there's always some deviation</li>
          <li><strong>Rate of convergence:</strong> Error shrinks roughly as 1/√n (standard error)</li>
          <li><strong>Quant relevance:</strong> This is why backtests need large sample sizes!</li>
        </ul>
      </div>
    </div>
  );
}
