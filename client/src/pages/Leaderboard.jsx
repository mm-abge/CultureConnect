import { useState, useEffect } from 'react';
import { getLeaderboard } from '../services/api';
import Toast from '../components/Toast';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await getLeaderboard();
      setLeaderboard(res.data.data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load leaderboard', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getMedal = (index) => {
    if (index === 0) return { icon: '🥇', color: '#fbbf24', glow: 'rgba(251,191,36,0.3)' };
    if (index === 1) return { icon: '🥈', color: '#94a3b8', glow: 'rgba(148,163,184,0.3)' };
    if (index === 2) return { icon: '🥉', color: '#d97706', glow: 'rgba(217,119,6,0.3)' };
    return null;
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="text-xl animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading leaderboard...</div></div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-3">
          <span className="bg-gradient-to-r from-amber-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent">
            🏆 Product Leaderboard
          </span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Products ranked by community "Yes" votes</p>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 mb-10 items-end">
          {[1, 0, 2].map((idx) => {
            const item = leaderboard[idx];
            if (!item) return null; // Added safety check in case there are only 1 or 2 products
            const medal = getMedal(idx);
            return (
              <div key={item.id}
                className={`rounded-2xl p-5 border text-center transition-all duration-300 hover:-translate-y-1 ${idx === 0 ? 'md:pb-8' : ''} ${idx === 0 ? 'order-first md:order-none' : ''}`}
                style={{
                  background: 'var(--glass)',
                  borderColor: medal.color,
                  boxShadow: `0 0 30px ${medal.glow}`,
                  transform: idx === 0 ? 'scale(1.05)' : 'none',
                  zIndex: idx === 0 ? 10 : 1,
                }}>
                <div className="text-4xl mb-2">{medal.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>{item.sme_name}</p>
                <div className="text-3xl font-extrabold mb-1" style={{ color: medal.color }}>{item.yes_votes}</div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Yes votes</p>
                <div className="mt-2 text-sm font-semibold" style={{ color: 'var(--accent)' }}>£{Number(item.price).toFixed(2)}</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Rankings Table */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: 'var(--surface)' }}>
                <th className="text-left px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Rank</th>
                <th className="text-left px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Product</th>
                <th className="text-left px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>SME</th>
                <th className="text-left px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Category</th>
                <th className="text-right px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Price</th>
                <th className="text-center px-5 py-4 text-sm font-semibold" style={{ color: '#10b981' }}>👍 Yes</th>
                <th className="text-center px-5 py-4 text-sm font-semibold" style={{ color: '#ef4444' }}>👎 No</th>
                <th className="text-center px-5 py-4 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Score</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((item, idx) => {
                const medal = getMedal(idx);
                return (
                  <tr key={item.id}
                    className="transition-colors duration-150 hover:bg-white/5 border-t"
                    style={{ borderColor: 'var(--glass-border)' }}>
                    <td className="px-5 py-4 font-bold text-lg">
                      {medal ? <span>{medal.icon}</span> : <span style={{ color: 'var(--text-secondary)' }}>#{idx + 1}</span>}
                    </td>
                    <td className="px-5 py-4 font-semibold text-white">{item.name}</td>
                    <td className="px-5 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{item.sme_name}</td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-1 rounded-lg text-xs font-medium" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-semibold" style={{ color: 'var(--accent)' }}>£{Number(item.price).toFixed(2)}</td>
                    <td className="px-5 py-4 text-center font-bold" style={{ color: '#10b981' }}>{item.yes_votes}</td>
                    <td className="px-5 py-4 text-center font-bold" style={{ color: '#ef4444' }}>{item.no_votes}</td>
                    <td className="px-5 py-4 text-center">
                      {item.approval_rate !== null ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-2 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
                            <div className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${item.approval_rate}%`, background: item.approval_rate >= 75 ? '#10b981' : item.approval_rate >= 50 ? '#f59e0b' : '#ef4444' }} />
                          </div>
                          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{item.approval_rate}%</span>
                        </div>
                      ) : (
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {leaderboard.length === 0 && (
        <div className="text-center py-16 rounded-xl border" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
          <p className="text-lg">No votes recorded yet. Be the first to vote!</p>
        </div>
      )}
    </div>
  );
}
