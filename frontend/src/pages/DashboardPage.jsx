import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { CreateTicketForm } from '../components/customer/CreateTicketForm';
import { TicketList } from '../components/customer/TicketList';
import { useState } from 'react';

export function DashboardPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('list');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
    // Redirect admin users to admin dashboard
    if (!loading && user && user.role === 'admin') {
      navigate('/admin');
    }
  }, [user, loading, navigate]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setTab('list')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              tab === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            My Tickets
          </button>
          <button
            onClick={() => setTab('create')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              tab === 'create'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-800 hover:bg-gray-100'
            }`}
          >
            Create Ticket
          </button>
        </div>

        {/* Tab Content */}
        {tab === 'list' && <TicketList />}
        {tab === 'create' && <CreateTicketForm />}
      </div>
    </div>
  );
}
