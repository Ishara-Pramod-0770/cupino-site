import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { ordersAPI, employeesAPI, inventoryAPI } from '../services/api';

const StatCard = ({ title, value, subtitle, icon, color, link }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    purple: 'bg-purple-100 text-purple-600',
    red: 'bg-red-100 text-red-600',
    coffee: 'bg-coffee-100 text-coffee-600',
  };

  const Card = (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-coffee-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-display font-bold text-coffee-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-coffee-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return link ? <Link to={link}>{Card}</Link> : Card;
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [employeeStats, setEmployeeStats] = useState(null);
  const [inventoryStats, setInventoryStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, ordersRes, empRes, invRes] = await Promise.all([
        ordersAPI.getStats(),
        ordersAPI.getAll({ limit: 5 }),
        employeesAPI.getStats().catch(() => ({ data: { data: null } })),
        inventoryAPI.getStats().catch(() => ({ data: { data: null } })),
      ]);
      setStats(statsRes.data.data);
      setRecentOrders(ordersRes.data.data);
      setEmployeeStats(empRes.data.data);
      setInventoryStats(invRes.data.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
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

  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-coffee-900">Dashboard</h1>
            <p className="text-coffee-600 mt-1">Welcome back! Here's what's happening today.</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="animate-spin h-10 w-10 text-coffee-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : (
            <>
              {/* Today's Income Highlight */}
              <div className="bg-gradient-to-r from-coffee-600 to-coffee-800 rounded-2xl p-6 mb-8 text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-coffee-200 text-sm font-medium">Today's Income</p>
                    <p className="text-4xl font-display font-bold mt-1">
                      ${(stats?.todayRevenue || 0).toFixed(2)}
                    </p>
                    <p className="text-coffee-300 text-sm mt-2">
                      From {stats?.todayOrders || 0} orders today
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-coffee-200 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold">${(stats?.totalRevenue || 0).toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Today's Orders"
                  value={stats?.todayOrders || 0}
                  color="blue"
                  link="/admin/orders"
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  }
                />
                <StatCard
                  title="Pending Orders"
                  value={stats?.pendingOrders || 0}
                  color="yellow"
                  link="/admin/orders"
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                />
                <StatCard
                  title="Active Employees"
                  value={employeeStats?.active || 0}
                  subtitle={`${employeeStats?.total || 0} total`}
                  color="purple"
                  link="/admin/employees"
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                />
                <StatCard
                  title="Low Stock Items"
                  value={inventoryStats?.lowStockCount || 0}
                  subtitle={`${inventoryStats?.totalItems || 0} total items`}
                  color={inventoryStats?.lowStockCount > 0 ? 'red' : 'green'}
                  link="/admin/inventory"
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  }
                />
              </div>

              {/* Quick Actions & Alerts */}
              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {/* Low Stock Alert */}
                {inventoryStats?.lowStockCount > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-red-700 font-medium mb-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      Low Stock Alert
                    </div>
                    <p className="text-sm text-red-600 mb-3">
                      {inventoryStats.lowStockItems?.slice(0, 3).map(i => i.name).join(', ')}
                      {inventoryStats.lowStockItems?.length > 3 && ` +${inventoryStats.lowStockItems.length - 3} more`}
                    </p>
                    <Link to="/admin/inventory?filter=low" className="text-sm text-red-700 font-medium hover:underline">
                      View all low stock items →
                    </Link>
                  </div>
                )}

                {/* Quick Links */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-coffee-900 mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Link to="/admin/orders" className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Manage Orders
                    </Link>
                    <Link to="/admin/employees" className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Manage Employees
                    </Link>
                    <Link to="/admin/inventory" className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Manage Inventory
                    </Link>
                    <Link to="/admin/messages" className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      View Messages
                    </Link>
                  </div>
                </div>

                {/* Employee Summary */}
                {employeeStats && (
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h3 className="font-semibold text-coffee-900 mb-3">Team Overview</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-coffee-600">Active Staff</span>
                        <span className="font-medium text-green-600">{employeeStats.active}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-coffee-600">On Leave</span>
                        <span className="font-medium text-yellow-600">{employeeStats.onLeave}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-coffee-600">Monthly Salary</span>
                        <span className="font-medium text-coffee-900">${employeeStats.monthlySalaryExpense?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-coffee-100 flex items-center justify-between">
                  <h2 className="text-xl font-display font-bold text-coffee-900">Recent Orders</h2>
                  <Link to="/admin/orders" className="text-coffee-600 hover:text-coffee-800 font-medium text-sm">
                    View all →
                  </Link>
                </div>
                {recentOrders.length === 0 ? (
                  <div className="p-12 text-center">
                    <p className="text-coffee-500">No orders yet</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-cream-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Order</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Customer</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Items</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Total</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase tracking-wider">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-coffee-100">
                        {recentOrders.map((order) => (
                          <tr key={order._id} className="hover:bg-cream-50 transition">
                            <td className="px-6 py-4">
                              <Link to={`/admin/orders/${order._id}`} className="font-medium text-coffee-900 hover:text-coffee-600">
                                {order.orderNumber}
                              </Link>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-coffee-900">{order.customerName}</p>
                              <p className="text-sm text-coffee-500">{order.customerEmail}</p>
                            </td>
                            <td className="px-6 py-4 text-coffee-600">
                              {order.items.length} items
                            </td>
                            <td className="px-6 py-4 font-semibold text-coffee-900">
                              ${order.totalAmount.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-coffee-600 text-sm">
                              {formatDate(order.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
