import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminPortal from './pages/AdminPortal';
import SMEDashboard from './pages/SMEDashboard';
import Residents from './pages/Residents';
import Products from './pages/Products';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen" style={{ background: 'var(--bg-dark)' }}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminPortal />} />
            <Route path="/sme" element={<SMEDashboard />} />
            <Route path="/residents" element={<Residents />} />
            <Route path="/products" element={<Products />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </main>
        <footer className="border-t py-8 text-center text-sm" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
          <p>© 2026 CultureConnect — Bridging communities with local cultural SMEs</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
