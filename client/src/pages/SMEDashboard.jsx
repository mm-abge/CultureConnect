import { useState, useEffect } from 'react';
import { getSMEs, createSME, getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';
import Toast from '../components/Toast';

const CATEGORIES = ['Art', 'Music', 'Crafts', 'Dance', 'Health & Wellness', 'Theatre', 'Photography', 'Culinary'];

export default function SMEDashboard() {
  const [smes, setSmes] = useState([]);
  const [products, setProducts] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [editingProduct, setEditingProduct] = useState(null);
  const [errors, setErrors] = useState({});

  // SME form
  const [smeForm, setSmeForm] = useState({ name: '', contact: '', portfolio_link: '' });
  // Product form
  const emptyProduct = { sme_id: '', name: '', description: '', price: '', category: '', status: 'available' };
  const [productForm, setProductForm] = useState(emptyProduct);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [smesRes, productsRes] = await Promise.all([getSMEs(), getProducts()]);
      setSmes(smesRes.data.data);
      setProducts(productsRes.data.data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to load data', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // --- SME Handlers ---
  const handleAddSME = async (e) => {
    e.preventDefault();
    setErrors({});
    const errs = {};
    if (!smeForm.name.trim()) errs.smeName = 'Name is required';
    if (!smeForm.contact.trim()) errs.smeContact = 'Contact is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      await createSME(smeForm);
      setSmeForm({ name: '', contact: '', portfolio_link: '' });
      setToast({ message: 'SME added successfully!', type: 'success' });
      fetchData();
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to add SME', type: 'error' });
    }
  };

  // --- Product Handlers ---
  const validateProduct = () => {
    const errs = {};
    if (!productForm.sme_id) errs.sme_id = 'Please select an SME';
    if (!productForm.name.trim()) errs.name = 'Product name is required';
    if (!productForm.price || isNaN(productForm.price) || Number(productForm.price) < 0) errs.price = 'Valid price required';
    if (!productForm.category) errs.category = 'Category is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    if (!validateProduct()) return;
    const data = { ...productForm, sme_id: Number(productForm.sme_id), price: Number(productForm.price) };
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, data);
        setToast({ message: 'Product updated!', type: 'success' });
      } else {
        await createProduct(data);
        setToast({ message: 'Product created!', type: 'success' });
      }
      setProductForm(emptyProduct);
      setEditingProduct(null);
      fetchData();
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to save product', type: 'error' });
    }
  };

  const handleEditProduct = (p) => {
    setEditingProduct(p);
    setProductForm({ sme_id: p.sme_id, name: p.name, description: p.description || '', price: p.price, category: p.category, status: p.status });
    setActiveTab('products');
    setErrors({});
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      setToast({ message: 'Product deleted', type: 'success' });
      fetchData();
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to delete', type: 'error' });
    }
  };

  const inputClass = () =>
    `w-full px-4 py-3 rounded-xl border text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all`

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="text-xl animate-pulse" style={{ color: 'var(--text-secondary)' }}>Loading...</div></div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">🎨 SME Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage SME profiles and cultural products.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {['products', 'smes'].map((tab) => (
          <button key={tab} onClick={() => { setActiveTab(tab); setErrors({}); }}
            className="px-5 py-2.5 rounded-xl font-medium transition-all duration-200 cursor-pointer"
            style={{
              background: activeTab === tab ? 'var(--primary)' : 'var(--glass)',
              color: activeTab === tab ? '#fff' : 'var(--text-secondary)',
              border: `1px solid ${activeTab === tab ? 'var(--primary)' : 'var(--glass-border)'}`,
            }}>
            {tab === 'products' ? '📦 Products' : '🏢 SME Profiles'}
          </button>
        ))}
      </div>

      {activeTab === 'products' && (
        <>
          {/* Product Form */}
          <div className="rounded-2xl p-6 mb-8 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
            <h2 className="text-xl font-semibold mb-4">
              {editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}
            </h2>
            <form onSubmit={handleSubmitProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>SME *</label>
                <select id="product-sme-select" value={productForm.sme_id}
                  onChange={(e) => setProductForm({ ...productForm, sme_id: e.target.value })}
                  className={inputClass('sme_id')}
                  style={{ background: 'var(--surface)', borderColor: errors.sme_id ? 'var(--danger)' : 'var(--glass-border)' }}>
                  <option value="">Select SME...</option>
                  {smes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                {errors.sme_id && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.sme_id}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Product Name *</label>
                <input id="product-name-input" type="text" value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g., Art Classes"
                  className={inputClass('name')}
                  style={{ background: 'var(--surface)', borderColor: errors.name ? 'var(--danger)' : 'var(--glass-border)' }} />
                {errors.name && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.name}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Description</label>
                <textarea id="product-desc-input" value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Describe the product or service..."
                  rows={3}
                  className={inputClass('description')}
                  style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Price (£) *</label>
                <input id="product-price-input" type="number" step="0.01" min="0" value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  placeholder="0.00"
                  className={inputClass('price')}
                  style={{ background: 'var(--surface)', borderColor: errors.price ? 'var(--danger)' : 'var(--glass-border)' }} />
                {errors.price && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.price}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Category *</label>
                <select id="product-category-select" value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className={inputClass('category')}
                  style={{ background: 'var(--surface)', borderColor: errors.category ? 'var(--danger)' : 'var(--glass-border)' }}>
                  <option value="">Select category...</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.category}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Status</label>
                <select id="product-status-select" value={productForm.status}
                  onChange={(e) => setProductForm({ ...productForm, status: e.target.value })}
                  className={inputClass('status')}
                  style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }}>
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
              <div className="flex items-end gap-3">
                <button type="submit"
                  className="px-6 py-3 rounded-xl font-semibold text-white cursor-pointer transition-all duration-200 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 4px 15px rgba(99,102,241,0.3)' }}>
                  {editingProduct ? '💾 Update' : '➕ Create'}
                </button>
                {editingProduct && (
                  <button type="button" onClick={() => { setEditingProduct(null); setProductForm(emptyProduct); setErrors({}); }}
                    className="px-6 py-3 rounded-xl font-semibold cursor-pointer transition-all"
                    style={{ background: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--glass-border)' }}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Products List */}
          <h2 className="text-xl font-semibold mb-4">All Products ({products.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p.id} className="rounded-xl p-5 border transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>by {p.sme?.name}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-sm mb-3 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold" style={{ color: 'var(--accent)' }}>£{Number(p.price).toFixed(2)}</span>
                    <span className="px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--surface-light)', color: 'var(--text-secondary)' }}>{p.category}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEditProduct(p)}
                      className="px-3 py-1 rounded-lg text-sm cursor-pointer transition-all hover:bg-indigo-500/20"
                      style={{ color: 'var(--primary-light)' }}>✏️</button>
                    <button onClick={() => handleDeleteProduct(p.id)}
                      className="px-3 py-1 rounded-lg text-sm cursor-pointer transition-all hover:bg-red-500/20"
                      style={{ color: 'var(--danger)' }}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'smes' && (
        <>
          {/* SME Form */}
          <div className="rounded-2xl p-6 mb-8 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
            <h2 className="text-xl font-semibold mb-4">➕ Register New SME</h2>
            <form onSubmit={handleAddSME} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Name *</label>
                <input id="sme-name-input" type="text" value={smeForm.name}
                  onChange={(e) => setSmeForm({ ...smeForm, name: e.target.value })}
                  placeholder="Business name"
                  className={inputClass('smeName')}
                  style={{ background: 'var(--surface)', borderColor: errors.smeName ? 'var(--danger)' : 'var(--glass-border)' }} />
                {errors.smeName && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.smeName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Contact *</label>
                <input id="sme-contact-input" type="text" value={smeForm.contact}
                  onChange={(e) => setSmeForm({ ...smeForm, contact: e.target.value })}
                  placeholder="Email or phone"
                  className={inputClass('smeContact')}
                  style={{ background: 'var(--surface)', borderColor: errors.smeContact ? 'var(--danger)' : 'var(--glass-border)' }} />
                {errors.smeContact && <p className="text-sm mt-1" style={{ color: 'var(--danger)' }}>{errors.smeContact}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Portfolio URL</label>
                <input id="sme-portfolio-input" type="url" value={smeForm.portfolio_link}
                  onChange={(e) => setSmeForm({ ...smeForm, portfolio_link: e.target.value })}
                  placeholder="https://..."
                  className={inputClass()}
                  style={{ background: 'var(--surface)', borderColor: 'var(--glass-border)' }} />
              </div>
              <div className="md:col-span-3">
                <button type="submit"
                  className="px-6 py-3 rounded-xl font-semibold text-white cursor-pointer transition-all duration-200 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 4px 15px rgba(99,102,241,0.3)' }}>
                  ➕ Register SME
                </button>
              </div>
            </form>
          </div>

          {/* SME List */}
          <h2 className="text-xl font-semibold mb-4">Registered SMEs ({smes.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {smes.map((s) => (
              <div key={s.id} className="rounded-xl p-5 border" style={{ background: 'var(--glass)', borderColor: 'var(--glass-border)' }}>
                <h3 className="text-lg font-semibold text-white mb-1">{s.name}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>📧 {s.contact}</p>
                {s.portfolio_link && (
                  <a href={s.portfolio_link} target="_blank" rel="noreferrer" className="text-sm mt-1 inline-block" style={{ color: 'var(--primary-light)' }}>
                    🔗 Portfolio
                  </a>
                )}
                <div className="mt-3">
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'var(--accent)', color: '#000' }}>
                    {s.products?.length || 0} Product{(s.products?.length || 0) !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
