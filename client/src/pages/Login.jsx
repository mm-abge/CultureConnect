import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    try {
      const user = await login(username.trim(), password);
      // Redirect based on role
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'sme') navigate('/sme');
      else navigate('/');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-dark)' }}>
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4" style={{ background: 'var(--primary)' }}>
            <span className="text-4xl">🌐</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">CultureConnect</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Sign in to access the platform</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border p-8" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
          <form onSubmit={handleSubmit} noValidate>
            {/* Error alert */}
            {error && (
              <div className="mb-5 flex items-start gap-3 p-4 rounded-xl border" style={{ background: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.3)', color: '#f87171' }}>
                <span>⚠️</span>
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Username */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-2 text-white" htmlFor="login-username">Username</label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                className="w-full px-4 py-3 rounded-xl border text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 transition-all"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--glass-border)',
                  focusRingColor: 'var(--primary)',
                }}
              />
            </div>

            {/* Password */}
            <div className="mb-7">
              <label className="block text-sm font-medium mb-2 text-white" htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl border text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 transition-all"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--glass-border)',
                }}
              />
            </div>

            {/* Submit */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'var(--primary)' }}
            >
              {loading ? '⏳ Signing in...' : '🔑 Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--glass-border)' }}>
            <p className="text-xs font-semibold mb-3 uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Demo Credentials</p>
            <div className="grid grid-cols-1 gap-2">
              {[
                { role: 'admin', username: 'admin', icon: '👑', color: '#f59e0b' },
                { role: 'sme', username: 'sme_user', icon: '🏢', color: '#6366f1' },
                { role: 'resident', username: 'resident_user', icon: '👤', color: '#10b981' },
              ].map(({ role, username: u, icon, color }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => { setUsername(u); setPassword('password123'); }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left transition-all hover:opacity-80 cursor-pointer"
                  style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }}
                >
                  <span className="text-lg">{icon}</span>
                  <div>
                    <span className="text-xs font-semibold" style={{ color }}>{role.toUpperCase()}</span>
                    <p className="text-xs text-white">{u} / password123</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
