import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import Footer from '../components/Footer';

const StatusBadge = ({ status }) => {
  const statusStyles = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    preparing: 'bg-purple-100 text-purple-800',
    ready: 'bg-green-100 text-green-800',
    completed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyles[status] || statusStyles.pending}`}>
      {status}
    </span>
  );
};

const getCategoryIcon = (category) => {
  const icons = {
    coffee: '☕',
    food: '🥙',
    drinks: '🥤',
    sweets: '🥐',
  };
  return icons[category?.toLowerCase()] || '🍽️';
};

// Edit Order Modal
const EditOrderModal = ({ order, onClose, onSave }) => {
  const [items, setItems] = useState(order.items.map(item => ({ ...item })));
  const [notes, setNotes] = useState(order.notes || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    setItems(prev => prev.map((item, i) =>
      i === index ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (index) => {
    if (items.length === 1) {
      setError('Order must have at least one item');
      return;
    }
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const getTotal = () => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      await onSave(order._id, { items, notes });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-coffee-100 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-coffee-900">Edit Order</h2>
            <p className="text-sm text-coffee-500">{order.orderNumber}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={index} className="bg-cream-50 rounded-xl p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-coffee-100 rounded-full flex items-center justify-center text-sm">
                      {getCategoryIcon(item.category)}
                    </span>
                    <div>
                      <p className="font-medium text-coffee-900">{item.name}</p>
                      <p className="text-sm text-coffee-500">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="w-8 h-8 rounded-full hover:bg-red-100 flex items-center justify-center text-coffee-400 hover:text-red-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center text-coffee-700 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="font-display font-semibold text-coffee-900 w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center text-coffee-700 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <span className="font-display font-bold text-coffee-700">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Notes */}
          <div className="mt-4">
            <label className="block font-body text-sm text-coffee-700 mb-1">
              Special instructions
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any allergies or special requests?"
              rows={2}
              className="w-full px-3 py-2 text-sm border border-coffee-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-500 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-coffee-100 bg-cream-50">
          <div className="flex justify-between items-center mb-4">
            <span className="font-body text-lg text-coffee-700">New Total</span>
            <span className="font-display text-2xl font-bold text-coffee-900">
              ${getTotal().toFixed(2)}
            </span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 border border-coffee-200 text-coffee-700 rounded-xl font-medium hover:bg-coffee-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 py-3 px-4 bg-coffee-600 text-white rounded-xl font-medium hover:bg-coffee-700 transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Delete Confirmation Modal
const DeleteConfirmModal = ({ order, onClose, onConfirm }) => {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await onConfirm(order._id);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete order');
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl p-6">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-coffee-900 text-center mb-2">
          Delete Order?
        </h3>
        <p className="text-coffee-600 text-center mb-4">
          Are you sure you want to delete order <strong>{order.orderNumber}</strong>? This action cannot be undone.
        </p>
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center">
            {error}
          </div>
        )}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-coffee-200 text-coffee-700 rounded-xl font-medium hover:bg-coffee-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingOrder, setEditingOrder] = useState(null);
  const [deletingOrder, setDeletingOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data.data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrder = async (orderId, data) => {
    const response = await ordersAPI.update(orderId, data);
    setOrders(prev => prev.map(order =>
      order._id === orderId ? response.data.data : order
    ));
  };

  const handleDeleteOrder = async (orderId) => {
    const response = await ordersAPI.delete(orderId);
    if (response.data.success) {
      setOrders(prev => prev.filter(order => order._id !== orderId));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-coffee-100">
      {/* Header */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-coffee-600 hover:text-coffee-800 transition mb-6">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to home
          </Link>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-coffee-900">My Orders</h1>
          <p className="text-coffee-600 mt-2">View your order history and track current orders</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="animate-spin h-10 w-10 text-coffee-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-coffee-600">{error}</p>
              <button onClick={fetchOrders} className="mt-4 btn-primary">
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-coffee-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-coffee-800 mb-2">No orders yet</h3>
              <p className="text-coffee-600 mb-6">Start ordering your favorite items from our menu!</p>
              <Link to="/#menu" className="btn-primary">
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-white rounded-2xl shadow-md overflow-hidden">
                  {/* Order Header */}
                  <div className="p-6 border-b border-coffee-100">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display text-lg font-bold text-coffee-900">
                            {order.orderNumber}
                          </h3>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="text-sm text-coffee-500">{formatDate(order.createdAt)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-2xl font-bold text-coffee-900">
                          ${order.totalAmount.toFixed(2)}
                        </p>
                        <p className="text-sm text-coffee-500">{order.items.length} items</p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6 bg-cream-50/50">
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 bg-coffee-100 rounded-full flex items-center justify-center text-sm">
                              {getCategoryIcon(item.category)}
                            </span>
                            <div>
                              <p className="font-medium text-coffee-900">{item.name}</p>
                              <p className="text-sm text-coffee-500">{item.category}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-coffee-900">x{item.quantity}</p>
                            <p className="text-sm text-coffee-500">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <div className="mt-4 pt-4 border-t border-coffee-200">
                        <p className="text-sm text-coffee-600">
                          <span className="font-medium">Notes:</span> {order.notes}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons - Only for pending orders */}
                    {order.status === 'pending' && (
                      <div className="mt-4 pt-4 border-t border-coffee-200 flex gap-3">
                        <button
                          onClick={() => setEditingOrder(order)}
                          className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-coffee-100 text-coffee-700 rounded-xl font-medium hover:bg-coffee-200 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit Order
                        </button>
                        <button
                          onClick={() => setDeletingOrder(order)}
                          className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete Order
                        </button>
                      </div>
                    )}

                    {/* Status message for non-pending orders */}
                    {order.status !== 'pending' && order.status !== 'completed' && order.status !== 'cancelled' && (
                      <div className="mt-4 pt-4 border-t border-coffee-200">
                        <p className="text-sm text-coffee-500 italic text-center">
                          Order is being processed and cannot be modified
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* Edit Modal */}
      {editingOrder && (
        <EditOrderModal
          order={editingOrder}
          onClose={() => setEditingOrder(null)}
          onSave={handleUpdateOrder}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingOrder && (
        <DeleteConfirmModal
          order={deletingOrder}
          onClose={() => setDeletingOrder(null)}
          onConfirm={handleDeleteOrder}
        />
      )}
    </div>
  );
};

export default MyOrdersPage;
