import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import IdentificationPage from './pages/IdentificationPage';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-emerald-500/30">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<IdentificationPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;