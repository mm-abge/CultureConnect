import { Link } from 'react-router-dom';

const features = [
  { icon: '🏛️', title: 'Admin Portal', desc: 'Manage areas and monitor community interest in cultural offerings.', to: '/admin', color: '#6366f1' },
  { icon: '🎨', title: 'SME Dashboard', desc: 'Add, edit, and manage cultural products and services.', to: '/sme', color: '#f59e0b' },
  { icon: '👥', title: 'Resident Hub', desc: 'Register, discover cultural experiences, and vote on favourites.', to: '/residents', color: '#10b981' },
  { icon: '🏆', title: 'Leaderboard', desc: 'See the most popular cultural products ranked by community votes.', to: '/leaderboard', color: '#ec4899' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, #6366f1 0%, transparent 60%)' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-amber-400 bg-clip-text text-transparent">
              CultureConnect
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Bridging communities with local cultural SMEs. Discover art classes, music lessons,
            handcrafted ceramics, and more from talented creators in your area.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/residents"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold no-underline text-white transition-all duration-300 hover:scale-105 shadow-xl"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 30px rgba(99,102,241,0.4)' }}>
              🚀 Get Started
            </Link>
            <Link to="/leaderboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold no-underline transition-all duration-300 hover:scale-105 border-2"
              style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)', background: 'var(--glass)' }}>
              🏆 View Leaderboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--text-secondary)' }}>
          Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Link key={f.to} to={f.to}
              className="group relative overflow-hidden rounded-2xl p-6 no-underline transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border"
              style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ background: f.color }} />
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
              <div className="mt-4 text-sm font-medium flex items-center gap-1" style={{ color: f.color }}>
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--glass-border)' }}>
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '5+', label: 'Areas' },
            { value: '5+', label: 'SMEs' },
            { value: '10+', label: 'Products' },
            { value: '100%', label: 'Community Driven' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-amber-400 bg-clip-text text-transparent">{s.value}</div>
              <div className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
