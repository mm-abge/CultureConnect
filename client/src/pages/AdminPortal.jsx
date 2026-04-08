import { useState, useEffect } from 'react';
import { getAreas, createArea, deleteArea, getResidents } from '../services/api';
import Toast from '../components/Toast';

export default function AdminPortal() {
  const [areas, setAreas] = useState([]);
  const [residents, setResidents] = useState([]);
  const [areaName, setAreaName] = useState('');
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [areasRes, residentsRes] = await Promise.all([getAreas(), getResidents()]);
      setAreas(areasRes.data.data);
      setResidents(residentsRes.data.data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load data', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddArea = async (e) => {
    e.preventDefault();
    setErrors({});
    if (!areaName.trim()) {
      setErrors({ name: 'Area name is required' });
      return;
    }
    try {
      await createArea({ name: areaName.trim() });
      setAreaName('');
      setToast({ message: 'Area added successfully!', type: 'success' });
      fetchData();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.message || 'Failed to add area';
      setToast({ message: msg, type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this area? All residents in this area will also be removed.')) return;
    try {
      await deleteArea(id);
      setToast({ message: 'Area deleted', type: 'success' });
      fetchData();
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to delete area', type: 'error' });
    }
  };

  const getResidentCountByArea = (areaId) => residents.filter((r) => r.area_id === areaId).length;

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="text-xl animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading...</div></div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">🏛️ Admin / Council Portal</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage community areas and monitor interest levels.</p>
      </div>

      {/* Add Area Form */}
      <div className="rounded-2xl p-6 mb-10 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
        <h2 className="text-xl font-semibold mb-4">Add New Area</h2>
        <form onSubmit={handleAddArea} className="flex gap-3 items-start">
          <div className="flex-1">
            <input
              id="area-name-input"
              type="text"
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              placeholder="Enter area name (e.g., Shoreditch)"
              className="w-full px-4 py-3 rounded-xl border text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
              style={{ background: 'var(--surface)', borderColor: errors.name ? 'var(--danger)' : 'var(--glass-border)', focusRingColor: 'var(--primary)' }}
              aria-label="Area name"
              aria-describedby={errors.name ? 'area-name-error' : undefined}
            />
            {errors.name && <p id="area-name-error" className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.name}</p>}
          </div>
          <button type="submit"
            className="px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 4px 15px rgba(99,102,241,0.3)' }}>
            + Add Area
          </button>
        </form>
      </div>

      {/* Areas Grid */}
      <h2 className="text-xl font-semibold mb-4">Community Areas ({areas.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {areas.map((area) => (
          <div key={area.id} className="rounded-xl p-5 border transition-all duration-200 hover:-translate-y-1"
            style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{area.name}</h3>
              <button onClick={() => handleDelete(area.id)}
                className="text-sm px-3 py-1 rounded-lg transition-all cursor-pointer hover:bg-red-500/20"
                style={{ color: 'var(--danger)' }}
                aria-label={`Delete ${area.name}`}>
                🗑️
              </button>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--primary)', color: '#fff' }}>
                👥 {getResidentCountByArea(area.id)} Resident{getResidentCountByArea(area.id) !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        ))}
        {areas.length === 0 && (
          <div className="col-span-full text-center py-12 rounded-xl border" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
            No areas yet. Add one above!
          </div>
        )}
      </div>
    </div>
  );
}
