import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { AdminTicketDashboard } from '../components/admin/AdminTicketDashboard';
import { useState } from 'react';

export function AdminPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('tickets');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
    // Redirect non-admin users to customer dashboard
    if (!loading && user && user.role !== 'admin') {
      navigate('/');
    }
  }, [user, loading, navigate]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Tabs */}
        <div className="flex gap-4 mb-6 overflow-x-auto">
          <button
            onClick={() => setTab('tickets')}
            className={`px-6 py-2 rounded-lg font-semibold transition whitespace-nowrap ${
              tab === 'tickets'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Tickets
          </button>
          <button
            onClick={() => setTab('analytics')}
            className={`px-6 py-2 rounded-lg font-semibold transition whitespace-nowrap ${
              tab === 'analytics'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setTab('settings')}
            className={`px-6 py-2 rounded-lg font-semibold transition whitespace-nowrap ${
              tab === 'settings'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Tab Content */}
        {tab === 'tickets' && <AdminTicketDashboard />}
        {tab === 'analytics' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Analytics</h2>
            <p className="text-gray-500">Analytics dashboard coming soon...</p>
          </div>
        )}
        {tab === 'settings' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Settings</h2>
            <p className="text-gray-500">Settings page coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}
