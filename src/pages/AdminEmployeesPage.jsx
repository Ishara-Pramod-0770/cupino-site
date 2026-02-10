import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { employeesAPI } from '../services/api';

const AdminEmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'barista',
    status: 'active',
    salary: '',
    address: '',
    hireDate: new Date().toISOString().split('T')[0],
    emergencyContact: { name: '', phone: '', relationship: '' },
    notes: '',
  });

  const roles = ['barista', 'cashier', 'manager', 'chef', 'cleaner', 'supervisor'];
  const statuses = ['active', 'inactive', 'on_leave'];

  useEffect(() => {
    fetchEmployees();
    fetchStats();
  }, [filter]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter !== 'all') params.status = filter;
      const response = await employeesAPI.getAll(params);
      setEmployees(response.data.data || []);
    } catch (err) {
      setError('Failed to load employees');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await employeesAPI.getStats();
      setStats(response.data.data);
    } catch (err) {
      console.error('Failed to load stats');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingEmployee) {
        await employeesAPI.update(editingEmployee._id, formData);
      } else {
        await employeesAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      await fetchEmployees();
      await fetchStats();
    } catch (err) {
      console.error('Save error:', err);
      setError(err.response?.data?.message || 'Failed to save employee. Make sure server is running.');
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      role: employee.role,
      status: employee.status,
      salary: employee.salary,
      address: employee.address || '',
      hireDate: employee.hireDate?.split('T')[0] || '',
      emergencyContact: employee.emergencyContact || { name: '', phone: '', relationship: '' },
      notes: employee.notes || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    try {
      await employeesAPI.delete(id);
      fetchEmployees();
      fetchStats();
    } catch (err) {
      setError('Failed to delete employee');
    }
  };

  const resetForm = () => {
    setEditingEmployee(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'barista',
      status: 'active',
      salary: '',
      address: '',
      hireDate: new Date().toISOString().split('T')[0],
      emergencyContact: { name: '', phone: '', relationship: '' },
      notes: '',
    });
  };

  const getRoleColor = (role) => {
    const colors = {
      manager: 'bg-purple-100 text-purple-700',
      supervisor: 'bg-blue-100 text-blue-700',
      barista: 'bg-coffee-100 text-coffee-700',
      cashier: 'bg-green-100 text-green-700',
      chef: 'bg-orange-100 text-orange-700',
      cleaner: 'bg-gray-100 text-gray-700',
    };
    return colors[role] || 'bg-gray-100 text-gray-700';
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-red-100 text-red-700',
      on_leave: 'bg-yellow-100 text-yellow-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar />

      <div className="flex-1 overflow-auto">
        {/* Page Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-8 py-20 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-coffee-900">Employees</h1>
              <p className="text-coffee-600 mt-1">Manage your team members</p>
            </div>
            <button
              onClick={() => { resetForm(); setShowModal(true); }}
              className="px-5 py-3 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition flex items-center gap-2 shadow-md font-medium"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Employee
            </button>
          </div>
        </div>

        <div className="p-8">
        <div className="max-w-7xl mx-auto">

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-coffee-900">{stats.total}</div>
                <div className="text-sm text-coffee-500">Total Employees</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-green-600">{stats.active}</div>
                <div className="text-sm text-coffee-500">Active</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-yellow-600">{stats.onLeave}</div>
                <div className="text-sm text-coffee-500">On Leave</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-coffee-700">${stats.monthlySalaryExpense?.toLocaleString()}</div>
                <div className="text-sm text-coffee-500">Monthly Salary</div>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-coffee-600 font-medium">Filter:</span>
              {['all', ...statuses].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                    filter === status
                      ? 'bg-coffee-600 text-white'
                      : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200'
                  }`}
                >
                  {status === 'all' ? 'All' : status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Employees Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-coffee-600"></div>
              </div>
            ) : error ? (
              <div className="p-4 text-red-600">{error}</div>
            ) : employees.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-coffee-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-coffee-500">No employees found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-cream-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Employee</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Phone</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Salary</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-coffee-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-coffee-100">
                    {employees.map((employee) => (
                      <tr key={employee._id} className="hover:bg-cream-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-coffee-200 rounded-full flex items-center justify-center">
                              <span className="font-semibold text-coffee-700">
                                {employee.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-coffee-900">{employee.name}</p>
                              <p className="text-sm text-coffee-500">{employee.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(employee.role)}`}>
                            {employee.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(employee.status)}`}>
                            {employee.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-coffee-600">{employee.phone}</td>
                        <td className="px-6 py-4 font-medium text-coffee-900">${employee.salary?.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(employee)}
                              className="p-2 text-coffee-600 hover:bg-coffee-100 rounded-lg transition"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(employee._id)}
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-coffee-100">
              <h2 className="text-xl font-display font-bold text-coffee-900">
                {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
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
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Role *</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent capitalize"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role} className="capitalize">{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent capitalize"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status} className="capitalize">{status.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Salary *</label>
                  <input
                    type="number"
                    required
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Hire Date</label>
                  <input
                    type="date"
                    value={formData.hireDate}
                    onChange={(e) => setFormData({ ...formData, hireDate: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="pt-4 border-t border-coffee-100">
                <h3 className="font-medium text-coffee-800 mb-3">Emergency Contact</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.emergencyContact.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      emergencyContact: { ...formData.emergencyContact, name: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={formData.emergencyContact.phone}
                    onChange={(e) => setFormData({
                      ...formData,
                      emergencyContact: { ...formData.emergencyContact, phone: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Relationship"
                    value={formData.emergencyContact.relationship}
                    onChange={(e) => setFormData({
                      ...formData,
                      emergencyContact: { ...formData.emergencyContact, relationship: e.target.value }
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
                  {editingEmployee ? 'Update' : 'Add'} Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEmployeesPage;
