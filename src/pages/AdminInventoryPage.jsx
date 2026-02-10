import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { inventoryAPI } from '../services/api';

const AdminInventoryPage = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    category: 'coffee',
    quantity: '',
    unit: 'kg',
    minStock: '',
    costPrice: '',
    supplier: { name: '', contact: '', email: '' },
    expiryDate: '',
    location: '',
    notes: '',
  });

  const [stockUpdate, setStockUpdate] = useState({
    quantity: '',
    action: 'add',
  });

  const categories = ['coffee', 'tea', 'dairy', 'bakery', 'syrups', 'cups', 'food', 'cleaning', 'other'];
  const units = ['kg', 'g', 'L', 'ml', 'pcs', 'boxes', 'bags'];

  useEffect(() => {
    fetchInventory();
    fetchStats();
  }, [filter]);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter !== 'all') {
        if (filter === 'low') {
          params.lowStock = 'true';
        } else {
          params.category = filter;
        }
      }
      const response = await inventoryAPI.getAll(params);
      setInventory(response.data.data || []);
    } catch (err) {
      setError('Failed to load inventory');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await inventoryAPI.getStats();
      setStats(response.data.data);
    } catch (err) {
      console.error('Failed to load stats');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingItem) {
        await inventoryAPI.update(editingItem._id, formData);
      } else {
        await inventoryAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      await fetchInventory();
      await fetchStats();
    } catch (err) {
      console.error('Save error:', err);
      setError(err.response?.data?.message || 'Failed to save item. Make sure server is running.');
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    try {
      await inventoryAPI.updateStock(editingItem._id, stockUpdate);
      setShowStockModal(false);
      setStockUpdate({ quantity: '', action: 'add' });
      setEditingItem(null);
      fetchInventory();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update stock');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      minStock: item.minStock,
      costPrice: item.costPrice,
      supplier: item.supplier || { name: '', contact: '', email: '' },
      expiryDate: item.expiryDate?.split('T')[0] || '',
      location: item.location || '',
      notes: item.notes || '',
    });
    setShowModal(true);
  };

  const openStockModal = (item) => {
    setEditingItem(item);
    setStockUpdate({ quantity: '', action: 'add' });
    setShowStockModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await inventoryAPI.delete(id);
      fetchInventory();
      fetchStats();
    } catch (err) {
      setError('Failed to delete item');
    }
  };

  const resetForm = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'coffee',
      quantity: '',
      unit: 'kg',
      minStock: '',
      costPrice: '',
      supplier: { name: '', contact: '', email: '' },
      expiryDate: '',
      location: '',
      notes: '',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      coffee: 'bg-coffee-100 text-coffee-700',
      tea: 'bg-green-100 text-green-700',
      dairy: 'bg-blue-100 text-blue-700',
      bakery: 'bg-orange-100 text-orange-700',
      syrups: 'bg-purple-100 text-purple-700',
      cups: 'bg-gray-100 text-gray-700',
      food: 'bg-yellow-100 text-yellow-700',
      cleaning: 'bg-cyan-100 text-cyan-700',
      other: 'bg-slate-100 text-slate-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar />

      <div className="flex-1 overflow-auto">
        {/* Page Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-8 py-20 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-coffee-900">Inventory</h1>
              <p className="text-coffee-600 mt-1">Manage your stock and supplies</p>
            </div>
            <button
              onClick={() => { resetForm(); setShowModal(true); }}
              className="px-5 py-3 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition flex items-center gap-2 shadow-md font-medium"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Item
            </button>
          </div>
        </div>

        <div className="p-8">
        <div className="max-w-7xl mx-auto">

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-coffee-900">{stats.totalItems}</div>
                <div className="text-sm text-coffee-500">Total Items</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className={`text-2xl font-bold ${stats.lowStockCount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {stats.lowStockCount}
                </div>
                <div className="text-sm text-coffee-500">Low Stock Items</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-coffee-700">
                  ${stats.totalInventoryValue?.toLocaleString()}
                </div>
                <div className="text-sm text-coffee-500">Total Value</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-blue-600">{stats.byCategory?.length || 0}</div>
                <div className="text-sm text-coffee-500">Categories</div>
              </div>
            </div>
          )}

          {/* Low Stock Alert */}
          {stats?.lowStockCount > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 text-red-700 font-medium mb-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Low Stock Alert
              </div>
              <div className="text-sm text-red-600">
                {stats.lowStockItems?.map(item => item.name).join(', ')}
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-coffee-600 font-medium">Filter:</span>
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === 'all' ? 'bg-coffee-600 text-white' : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('low')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === 'low' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700 hover:bg-red-200'
                }`}
              >
                Low Stock
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                    filter === cat ? 'bg-coffee-600 text-white' : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Inventory Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-coffee-600"></div>
              </div>
            ) : error ? (
              <div className="p-4 text-red-600">{error}</div>
            ) : inventory.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-coffee-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <p className="text-coffee-500">No inventory items found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-cream-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Min Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Cost</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-coffee-100">
                    {inventory.map((item) => (
                      <tr key={item._id} className={`hover:bg-cream-50 transition ${item.isLowStock ? 'bg-red-50/50' : ''}`}>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-coffee-900">{item.name}</p>
                            {item.location && <p className="text-sm text-coffee-500">{item.location}</p>}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${item.isLowStock ? 'text-red-600' : 'text-coffee-900'}`}>
                            {item.quantity} {item.unit}
                          </span>
                          {item.isLowStock && (
                            <span className="ml-2 text-xs text-red-500">Low!</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-coffee-600">{item.minStock} {item.unit}</td>
                        <td className="px-6 py-4 font-medium text-coffee-900">${item.costPrice}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => openStockModal(item)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Update Stock"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleEdit(item)}
                              className="p-2 text-coffee-600 hover:bg-coffee-100 rounded-lg transition"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(item._id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-coffee-100">
              <h2 className="text-xl font-display font-bold text-coffee-900">
                {editingItem ? 'Edit Item' : 'Add New Item'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent capitalize"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="capitalize">{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Quantity *</label>
                  <input
                    type="number"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Unit *</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  >
                    {units.map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Min Stock Level *</label>
                  <input
                    type="number"
                    required
                    value={formData.minStock}
                    onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Cost Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.costPrice}
                    onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Storage Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Supplier Info */}
              <div className="pt-4 border-t border-coffee-100">
                <h3 className="font-medium text-coffee-800 mb-3">Supplier Information</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Supplier Name"
                    value={formData.supplier.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      supplier: { ...formData.supplier, name: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Contact"
                    value={formData.supplier.contact}
                    onChange={(e) => setFormData({
                      ...formData,
                      supplier: { ...formData.supplier, contact: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.supplier.email}
                    onChange={(e) => setFormData({
                      ...formData,
                      supplier: { ...formData.supplier, email: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-1">Notes</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); resetForm(); }}
                  className="px-4 py-2 text-coffee-600 hover:bg-coffee-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition"
                >
                  {editingItem ? 'Update' : 'Add'} Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Update Modal */}
      {showStockModal && editingItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-coffee-100">
              <h2 className="text-xl font-display font-bold text-coffee-900">Update Stock</h2>
              <p className="text-coffee-600 text-sm mt-1">{editingItem.name}</p>
              <p className="text-coffee-500 text-sm">Current: {editingItem.quantity} {editingItem.unit}</p>
            </div>

            <form onSubmit={handleStockUpdate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-1">Action</label>
                <select
                  value={stockUpdate.action}
                  onChange={(e) => setStockUpdate({ ...stockUpdate, action: e.target.value })}
                  className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                >
                  <option value="add">Add Stock</option>
                  <option value="subtract">Remove Stock</option>
                  <option value="set">Set Exact Quantity</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-coffee-700 mb-1">Quantity ({editingItem.unit})</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={stockUpdate.quantity}
                  onChange={(e) => setStockUpdate({ ...stockUpdate, quantity: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowStockModal(false); setEditingItem(null); }}
                  className="px-4 py-2 text-coffee-600 hover:bg-coffee-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInventoryPage;
