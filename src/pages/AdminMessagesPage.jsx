import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { messagesAPI } from '../services/api';

const AdminMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchMessages();
  }, [filter]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (filter !== 'all') {
        params.isRead = filter === 'read';
      }
      const response = await messagesAPI.getAll(params);
      console.log('Messages response:', response.data);
      setMessages(response.data.data || []);
      setUnreadCount(response.data.unreadCount || 0);
    } catch (err) {
      console.error('Failed to load messages:', err);
      setError(err.response?.data?.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await messagesAPI.markAsRead(id);
      setMessages(messages.map(msg =>
        msg._id === id ? { ...msg, isRead: true } : msg
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
      if (selectedMessage?._id === id) {
        setSelectedMessage({ ...selectedMessage, isRead: true });
      }
    } catch (err) {
      console.error('Failed to mark as read');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await messagesAPI.delete(id);
      setMessages(messages.filter(msg => msg._id !== id));
      if (selectedMessage?._id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      console.error('Failed to delete message');
    }
  };

  const openMessage = (message) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      handleMarkAsRead(message._id);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex min-h-screen bg-cream-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-coffee-900">Messages</h1>
            <p className="text-coffee-600 mt-1">
              Contact form submissions from customers
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-1 bg-terracotta-100 text-terracotta-700 text-sm rounded-full font-medium">
                  {unreadCount} unread
                </span>
              )}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-coffee-600 font-medium">Filter:</span>
              {[
                { key: 'all', label: 'All Messages' },
                { key: 'unread', label: 'Unread' },
                { key: 'read', label: 'Read' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    filter === tab.key
                      ? 'bg-coffee-600 text-white'
                      : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {loading ? (
            <div className="bg-white rounded-xl shadow-sm flex items-center justify-center py-20">
              <svg className="animate-spin h-10 w-10 text-coffee-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200">{error}</div>
          ) : messages.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <div className="w-16 h-16 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-coffee-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-coffee-900 mb-2">No messages yet</h3>
              <p className="text-coffee-500">Messages from the contact form will appear here.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Messages List */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-coffee-100">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      onClick={() => openMessage(message)}
                      className={`p-4 cursor-pointer hover:bg-cream-50 transition ${
                        selectedMessage?._id === message._id ? 'bg-coffee-50' : ''
                      } ${!message.isRead ? 'bg-blue-50/50' : ''}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            {!message.isRead && (
                              <span className="w-2 h-2 bg-terracotta-500 rounded-full flex-shrink-0"></span>
                            )}
                            <h4 className={`font-medium truncate ${!message.isRead ? 'text-coffee-900' : 'text-coffee-700'}`}>
                              {message.name}
                            </h4>
                          </div>
                          <p className="text-sm text-coffee-500 truncate">{message.email}</p>
                          <p className={`text-sm mt-1 truncate ${!message.isRead ? 'font-medium text-coffee-800' : 'text-coffee-600'}`}>
                            {message.subject}
                          </p>
                        </div>
                        <span className="text-xs text-coffee-400 flex-shrink-0 ml-2">
                          {formatDate(message.createdAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Detail */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                {selectedMessage ? (
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-semibold text-coffee-900">{selectedMessage.subject}</h3>
                        <p className="text-sm text-coffee-500 mt-1">
                          From: <span className="font-medium">{selectedMessage.name}</span> ({selectedMessage.email})
                        </p>
                        <p className="text-sm text-coffee-400">
                          {formatDate(selectedMessage.createdAt)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!selectedMessage.isRead && (
                          <button
                            onClick={() => handleMarkAsRead(selectedMessage._id)}
                            className="p-2 text-coffee-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                            title="Mark as read"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(selectedMessage._id)}
                          className="p-2 text-coffee-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-coffee-100 pt-6">
                      <p className="text-coffee-700 whitespace-pre-wrap leading-relaxed">
                        {selectedMessage.message}
                      </p>
                    </div>

                    {/* Reply via Email */}
                    <div className="mt-6 pt-6 border-t border-coffee-100">
                      <a
                        href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Reply via Email
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-coffee-400">
                    <svg className="w-12 h-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p>Select a message to view</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMessagesPage;
