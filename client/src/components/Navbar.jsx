import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/admin', label: 'Admin Portal', icon: '🏛️' },
  { to: '/sme', label: 'SME Dashboard', icon: '🎨' },
  { to: '/residents', label: 'Residents', icon: '👥' },
  { to: '/products', label: 'Products', icon: '📦' },
  { to: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
        </div>
      )}
    </nav>
  );
}
