interface SidebarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h1>📈 Quant Academy</h1>
        <p>Master quantitative investing</p>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Overview</div>
        <div
          className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <span className="nav-item-icon">🏠</span>
          <span>Home</span>
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Level 1: Probability</div>
        <div
          className={`nav-item ${currentPage === 'level1-reading' ? 'active' : ''}`}
          onClick={() => onNavigate('level1-reading')}
        >
          <span className="nav-item-icon">📚</span>
          <span>Reading Materials</span>
        </div>
        <div
          className={`nav-item ${currentPage === 'problems' ? 'active' : ''}`}
          onClick={() => onNavigate('problems')}
        >
          <span className="nav-item-icon">✏️</span>
          <span>Chapter Problems</span>
        </div>
        <div
          className={`nav-item ${currentPage === 'coin-flip' ? 'active' : ''}`}
          onClick={() => onNavigate('coin-flip')}
        >
          <span className="nav-item-icon">🪙</span>
          <span>Law of Large Numbers</span>
        </div>
        <div
          className={`nav-item ${currentPage === 'bayesian' ? 'active' : ''}`}
          onClick={() => onNavigate('bayesian')}
        >
          <span className="nav-item-icon">🎯</span>
          <span>Bayesian Updater</span>
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Coming Soon</div>
        <div className="nav-item" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
          <span className="nav-item-icon">📊</span>
          <span>Level 2: Statistics</span>
        </div>
        <div className="nav-item" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
          <span className="nav-item-icon">💹</span>
          <span>Level 3: Finance</span>
        </div>
        <div className="nav-item" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
          <span className="nav-item-icon">🤖</span>
          <span>Level 4: ML/AI</span>
        </div>
      </div>
    </nav>
  );
}
