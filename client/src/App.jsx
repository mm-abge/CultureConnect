import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Home from './pages/Home';
import AdminPortal from './pages/AdminPortal';
import SMEDashboard from './pages/SMEDashboard';
import Residents from './pages/Residents';
import Products from './pages/Products';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route — login page has its own full-screen layout */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes — all share Navbar + footer layout */}
          <Route path="/*" element={
            <ProtectedRoute>
              <div className="min-h-screen" style={{ background: 'var(--bg-dark)' }}>
                <Navbar />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/admin" element={
                      <ProtectedRoute adminOnly>
                        <AdminPortal />
                      </ProtectedRoute>
                    } />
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
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
