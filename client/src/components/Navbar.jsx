import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null; // Don't show navbar if not logged in

  const links = [
    { to: '/', label: 'Home', icon: '🏠', roles: ['admin', 'sme', 'resident'] },
    { to: '/admin', label: 'Admin Portal', icon: '🏛️', roles: ['admin'] },
    { to: '/sme', label: 'SME Dashboard', icon: '🎨', roles: ['admin', 'sme'] },
    { to: '/residents', label: 'Residents', icon: '👥', roles: ['admin'] }, // optional: only admin creates residents
    { to: '/products', label: 'Products', icon: '📦', roles: ['admin', 'sme', 'resident'] },
    { to: '/leaderboard', label: 'Leaderboard', icon: '🏆', roles: ['admin', 'sme', 'resident'] },
  ].filter(link => link.roles.includes(user.role));

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300"
      style={{ background: 'rgba(15, 10, 46, 0.85)', borderColor: 'var(--glass-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 text-xl font-bold no-underline"
            style={{ color: 'var(--primary-light)' }}>
            <span className="text-2xl">🌍</span>
            <span className="bg-gradient-to-r from-indigo-400 to-amber-400 bg-clip-text text-transparent">
              CultureConnect
            </span>
          </NavLink>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1.5">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium no-underline whitespace-nowrap transition-all duration-200
                  ${isActive
                    ? 'text-white shadow-lg'
                    : 'hover:text-white'}`
                }
                style={({ isActive }) => ({
                  background: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--text-secondary)',
                  boxShadow: isActive ? '0 4px 15px rgba(99,102,241,0.35)' : 'none',
                })}
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
            ))}
          </div>

          {/* User Profile & Logout (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-sm font-bold text-white leading-tight">{user.username}</span>
              <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--primary-light)' }}>
                {user.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all hover:bg-white/10"
              style={{ color: 'var(--text-secondary)' }}
            >
              Sign out 🚪
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-md"
              aria-label="Toggle menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t px-2 pt-2 pb-3 space-y-1" style={{ background: 'var(--bg-dark)', borderColor: 'var(--glass-border)' }}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium no-underline transition-all duration-200
                ${isActive
                  ? 'text-white shadow-lg'
                  : 'hover:text-white hover:bg-white/5'}`
              }
              style={({ isActive }) => ({
                background: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? '#fff' : 'var(--text-secondary)',
              })}
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
          <div className="px-4 py-3 mt-2 border-t" style={{ borderColor: 'var(--glass-border)' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">{user.username}</p>
                <p className="text-xs uppercase" style={{ color: 'var(--primary-light)' }}>{user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-sm bg-red-500/20 text-red-400 font-medium"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
