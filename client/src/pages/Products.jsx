import { useState, useEffect } from 'react';
import { getProducts, getCategories } from '../services/api';
import Toast from '../components/Toast';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [underBudget, setUnderBudget] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async (category = '', maxPrice = '') => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (maxPrice) params.maxPrice = maxPrice;
      const res = await getProducts(params);
      setProducts(res.data.data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load products', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (cat, budget) => {
    setSelectedCategory(cat);
    setUnderBudget(budget);
    fetchProducts(cat, budget ? '200' : '');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">📦 Cultural Products</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore cultural products and services from local SMEs.</p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl p-5 mb-8 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>🏷️ Category:</span>
            <select id="filter-category-select" value={selectedCategory}
              onChange={(e) => handleFilter(e.target.value, underBudget)}
              className="px-4 py-2 rounded-xl border text-white text-sm focus:outline-none transition-all"
              style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }}>
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input id="filter-budget-checkbox" type="checkbox" checked={underBudget}
              onChange={(e) => handleFilter(selectedCategory, e.target.checked)}
              className="w-4 h-4 rounded accent-indigo-500" />
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>💷 Under £200</span>
          </label>
          {(selectedCategory || underBudget) && (
            <button onClick={() => handleFilter('', false)}
              className="text-sm px-3 py-1 rounded-xl cursor-pointer transition-all hover:bg-red-500/20"
              style={{ color: 'var(--danger)' }}>
              ✕ Clear filters
            </button>
          )}
          <span className="ml-auto text-sm" style={{ color: 'var(--text-secondary)' }}>
            {products.length} result{products.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-xl animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading products...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <div key={p.id}
              className="group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
              {/* Category header */}
              <div className="h-2" style={{
                background: p.category === 'Art' ? '#6366f1' :
                  p.category === 'Music' ? '#ec4899' :
                  p.category === 'Crafts' ? '#f59e0b' :
                  p.category === 'Dance' ? '#10b981' :
                  p.category === 'Health & Wellness' ? '#06b6d4' : '#8b5cf6'
              }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{p.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ml-2 whitespace-nowrap ${p.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {p.status === 'available' ? '● Available' : '● Unavailable'}
                  </span>
                </div>
                <p className="text-sm mb-4 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold" style={{ color: 'var(--accent)' }}>£{Number(p.price).toFixed(2)}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg text-xs font-medium" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>
                      {p.category}
                    </span>
                  </div>
                </div>
                {p.sme && (
                  <p className="text-xs mt-3 pt-3 border-t" style={{ color: 'var(--text-secondary)', borderColor: 'var(--glass-border)' }}>
                    🏢 {p.sme.name}
                  </p>
                )}
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="col-span-full text-center py-16 rounded-xl border" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
              <p className="text-lg mb-2">No products match your filters</p>
              <button onClick={() => handleFilter('', false)}
                className="px-4 py-2 rounded-xl cursor-pointer text-sm"
                style={{ background: 'var(--primary)', color: '#fff' }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
