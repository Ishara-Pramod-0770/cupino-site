import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { ordersAPI } from '../services/api';

const AdminOrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await ordersAPI.getOne(id);
      setOrder(response.data.data);
    } catch (err) {
      console.error('Failed to fetch order:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (newStatus) => {
    setUpdating(true);
    try {
      const response = await ordersAPI.updateStatus(id, newStatus);
      setOrder(response.data.data);
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      preparing: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || colors.pending;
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

  const statuses = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];

  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 transition mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to orders
          </button>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="animate-spin h-10 w-10 text-coffee-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : !order ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-coffee-600">Order not found</p>
              <Link to="/admin/orders" className="mt-4 inline-block btn-primary">
                Back to Orders
              </Link>
            </div>
          ) : (
            <>
              {/* Order Header */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl font-display font-bold text-coffee-900">
                        Order {order.orderNumber}
                      </h1>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-coffee-500">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-coffee-500">Total</p>
                    <p className="text-3xl font-display font-bold text-coffee-900">
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Status Update */}
                <div className="mt-6 pt-6 border-t border-coffee-100">
                  <label className="block text-sm font-medium text-coffee-700 mb-2">
                    Update Status
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {statuses.map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(status)}
                        disabled={updating || order.status === status}
                        className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                          order.status === status
                            ? 'bg-coffee-600 text-white cursor-default'
                            : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200 disabled:opacity-50'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h2 className="text-lg font-display font-bold text-coffee-900 mb-4">Customer Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-coffee-500">Name</p>
                    <p className="font-medium text-coffee-900">{order.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-coffee-500">Email</p>
                    <p className="font-medium text-coffee-900">{order.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-coffee-500">Phone</p>
                    <p className="font-medium text-coffee-900">{order.customerPhone || 'Not provided'}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                <div className="p-6 border-b border-coffee-100">
                  <h2 className="text-lg font-display font-bold text-coffee-900">Order Items</h2>
                </div>
                <div className="divide-y divide-coffee-100">
                  {order.items.map((item, index) => (
                    <div key={index} className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-coffee-100 rounded-lg flex items-center justify-center text-2xl">
                          {getCategoryIcon(item.category)}
                        </div>
                        <div>
                          <p className="font-medium text-coffee-900">{item.name}</p>
                          <p className="text-sm text-coffee-500 capitalize">{item.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-coffee-900">x{item.quantity}</p>
                        <p className="text-coffee-600">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-cream-50 flex justify-between items-center">
                  <span className="font-medium text-coffee-700">Subtotal</span>
                  <span className="text-xl font-display font-bold text-coffee-900">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Notes */}
              {order.notes && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-display font-bold text-coffee-900 mb-2">Special Instructions</h2>
                  <p className="text-coffee-600">{order.notes}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetailPage;
