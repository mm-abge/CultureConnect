import { useState, useEffect } from 'react';
import { getAreas, getResidents, createResident, getProducts, castVote, getVotesByResident } from '../services/api';
import Toast from '../components/Toast';

const AGE_GROUPS = ['Under 18', '18-25', '26-35', '36-45', '46-60', '60+'];
const GENDERS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export default function Residents() {
  const [areas, setAreas] = useState([]);
  const [residents, setResidents] = useState([]);
  const [products, setProducts] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('register');
  const [selectedResident, setSelectedResident] = useState(null);
  const [residentVotes, setResidentVotes] = useState([]);
  const [errors, setErrors] = useState({});

  const emptyForm = { name: '', area_id: '', age_group: '', gender: '', interests: '' };
  const [form, setForm] = useState(emptyForm);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [areasRes, residentsRes, productsRes] = await Promise.all([getAreas(), getResidents(), getProducts()]);
      setAreas(areasRes.data.data);
      setResidents(residentsRes.data.data);
      setProducts(productsRes.data.data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load data', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.area_id) errs.area_id = 'Please select an area';
    if (!form.age_group) errs.age_group = 'Age group is required';
    if (!form.gender) errs.gender = 'Gender is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const data = { ...form, area_id: Number(form.area_id) };
      await createResident(data);
      setForm(emptyForm);
      setToast({ message: 'Welcome to CultureConnect! 🎉', type: 'success' });
      fetchData();
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Registration failed', type: 'error' });
    }
  };

  const handleSelectResident = async (resident) => {
    setSelectedResident(resident);
    try {
      const res = await getVotesByResident(resident.id);
      setResidentVotes(res.data.data);
    } catch (err) {
      console.error(err);
      setResidentVotes([]);
    }
    setActiveTab('vote');
  };

  const handleVote = async (productId, value) => {
    if (!selectedResident) {
      setToast({ message: 'Please select a resident first', type: 'info' });
      return;
    }
    try {
      await castVote({ resident_id: selectedResident.id, product_id: productId, value });
      setToast({ message: `Vote "${value}" recorded!`, type: 'success' });
      const res = await getVotesByResident(selectedResident.id);
      setResidentVotes(res.data.data);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Vote failed', type: 'error' });
    }
  };

  const getExistingVote = (productId) => residentVotes.find((v) => v.product_id === productId);

  const inputStyle = (field) => ({
    background: 'var(--surface)',
    borderColor: errors[field] ? 'var(--danger)' : 'var(--glass-border)',
  });

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="text-xl animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading...</div></div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">👥 Resident Experience</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Register, explore cultural products, and vote on your favourites.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {[
          { key: 'register', icon: '📝', label: 'Register' },
          { key: 'directory', icon: '👥', label: 'Directory' },
          { key: 'vote', icon: '🗳️', label: 'Vote' },
        ].map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className="px-5 py-2.5 rounded-xl font-medium transition-all duration-200 cursor-pointer"
            style={{
              background: activeTab === tab.key ? 'var(--primary)' : 'var(--glass)',
              color: activeTab === tab.key ? '#fff' : 'var(--text-secondary)',
              border: `1px solid ${activeTab === tab.key ? 'var(--primary)' : 'var(--glass-border)'}`,
            }}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Register Tab */}
      {activeTab === 'register' && (
        <div className="rounded-2xl p-6 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
          <h2 className="text-xl font-semibold mb-4">📝 Resident Registration</h2>
          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Full Name *</label>
              <input id="resident-name-input" type="text" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                style={inputStyle('name')} />
              {errors.name && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Area *</label>
              <select id="resident-area-select" value={form.area_id}
                onChange={(e) => setForm({ ...form, area_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border text-white focus:outline-none focus:ring-2 transition-all"
                style={inputStyle('area_id')}>
                <option value="">Select your area...</option>
                {areas.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
              {errors.area_id && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.area_id}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Age Group *</label>
              <select id="resident-age-select" value={form.age_group}
                onChange={(e) => setForm({ ...form, age_group: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border text-white focus:outline-none focus:ring-2 transition-all"
                style={inputStyle('age_group')}>
                <option value="">Select age group...</option>
                {AGE_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              {errors.age_group && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.age_group}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Gender *</label>
              <select id="resident-gender-select" value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border text-white focus:outline-none focus:ring-2 transition-all"
                style={inputStyle('gender')}>
                <option value="">Select gender...</option>
                {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              {errors.gender && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.gender}</p>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Interests</label>
              <input id="resident-interests-input" type="text" value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
                placeholder="e.g., Art, Music, Dance"
                className="w-full px-4 py-3 rounded-xl border text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }} />
            </div>
            <div className="md:col-span-2">
              <button type="submit"
                className="px-8 py-3 rounded-xl font-semibold text-white cursor-pointer transition-all duration-200 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 15px rgba(16,185,129,0.3)' }}>
                🚀 Register
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Directory Tab */}
      {activeTab === 'directory' && (
        <>
          <h2 className="text-xl font-semibold mb-4">Registered Residents ({residents.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {residents.map((r) => (
              <div key={r.id} className="rounded-xl p-5 border cursor-pointer transition-all duration-200 hover:-translate-y-1"
                style={{ background: selectedResident?.id === r.id ? 'var(--surface-light)' : 'var(--glass)', borderColor: selectedResident?.id === r.id ? 'var(--primary)' : 'var(--glass-border)' }}
                onClick={() => handleSelectResident(r)}>
                <h3 className="text-lg font-semibold text-white">{r.name}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--primary)', color: '#fff' }}>📍 {r.area?.name}</span>
                  <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>{r.age_group}</span>
                  <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>{r.gender}</span>
                </div>
                {r.interests && <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>🎯 {r.interests}</p>}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Vote Tab */}
      {activeTab === 'vote' && (
        <>
          {selectedResident ? (
            <div className="mb-6 p-4 rounded-xl border" style={{ background: 'var(--surface-light)', borderColor: 'var(--primary)' }}>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Voting as:</p>
              <p className="text-lg font-bold text-white">{selectedResident.name} <span className="text-sm font-normal" style={{ color: 'var(--text-secondary)' }}>({selectedResident.area?.name})</span></p>
            </div>
          ) : (
            <div className="mb-6 p-6 rounded-xl border text-center" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
              <p className="text-lg mb-2">Please select a resident from the Directory tab first</p>
              <button onClick={() => setActiveTab('directory')}
                className="px-5 py-2 rounded-xl font-medium cursor-pointer"
                style={{ background: 'var(--primary)', color: '#fff' }}>
                👥 Go to Directory
              </button>
            </div>
          )}

          {selectedResident && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((p) => {
                const existing = getExistingVote(p.id);
                return (
                  <div key={p.id} className="rounded-xl p-5 border transition-all"
                    style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-sm my-2 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-bold" style={{ color: 'var(--accent)' }}>£{Number(p.price).toFixed(2)}</span>
                      <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>{p.category}</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleVote(p.id, 'Yes')}
                        className="flex-1 py-2 rounded-lg font-medium cursor-pointer transition-all text-sm"
                        style={{
                          background: existing?.value === 'Yes' ? '#10b981' : 'var(--surface)',
                          color: existing?.value === 'Yes' ? '#fff' : 'var(--text-secondary)',
                          border: `1px solid ${existing?.value === 'Yes' ? '#10b981' : 'var(--glass-border)'}`,
                        }}>
                        👍 Yes {existing?.value === 'Yes' && '✓'}
                      </button>
                      <button onClick={() => handleVote(p.id, 'No')}
                        className="flex-1 py-2 rounded-lg font-medium cursor-pointer transition-all text-sm"
                        style={{
                          background: existing?.value === 'No' ? '#ef4444' : 'var(--surface)',
                          color: existing?.value === 'No' ? '#fff' : 'var(--text-secondary)',
                          border: `1px solid ${existing?.value === 'No' ? '#ef4444' : 'var(--glass-border)'}`,
                        }}>
                        👎 No {existing?.value === 'No' && '✓'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
