import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { Level1Reading } from './pages/Level1Reading';
import { CoinFlipSimulator } from './pages/CoinFlipSimulator';
import { BayesianUpdater } from './pages/BayesianUpdater';
import { ChapterProblems } from './pages/ChapterProblems';
import './App.css';

type Page = 'home' | 'level1-reading' | 'coin-flip' | 'bayesian' | 'problems';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'level1-reading':
        return <Level1Reading />;
      case 'coin-flip':
        return <CoinFlipSimulator />;
      case 'bayesian':
        return <BayesianUpdater />;
      case 'problems':
        return <ChapterProblems />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
