import { useTickets } from '../../hooks/useTickets';
import { SkeletonLoader } from '../common/Loaders';
import { StatusBadge, PriorityBadge } from '../common/Badges';
import { formatDate } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ChevronRight, Filter, Download } from 'lucide-react';

export function AdminTicketDashboard() {
  const [filters, setFilters] = useState({ limit: 50 });
  const [sortBy, setSortBy] = useState('created_at');
  const { data: tickets, isLoading } = useTickets(filters);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Exporting tickets...');
  };

  if (isLoading) return <SkeletonLoader />;

  // Calculate stats
  const stats = {
    total: tickets?.length || 0,
    open: tickets?.filter((t) => t.status === 'open').length || 0,
    inProgress: tickets?.filter((t) => t.status === 'in_progress').length || 0,
    resolved: tickets?.filter((t) => t.status === 'resolved').length || 0,
    critical: tickets?.filter((t) => t.priority === 'critical').length || 0,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <StatCard label="Total Tickets" value={stats.total} color="bg-blue-500" />
        <StatCard label="Open" value={stats.open} color="bg-green-500" />
        <StatCard label="In Progress" value={stats.inProgress} color="bg-yellow-500" />
        <StatCard label="Resolved" value={stats.resolved} color="bg-purple-500" />
        <StatCard label="Critical" value={stats.critical} color="bg-red-500" />
      </div>

      {/* Filters & Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Filter className="w-6 h-6" />
            Ticket Management
          </h2>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <select
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <select
            value={filters.priority || ''}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="created_at">Newest First</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
          </select>

          <button
            onClick={() => setFilters({})}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Reset Filters
          </button>
        </div>

        {/* Tickets Table */}
        {tickets && tickets.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Title</th>
                  <th className="px-4 py-3 text-left font-semibold">Customer</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-left font-semibold">Priority</th>
                  <th className="px-4 py-3 text-left font-semibold">Created</th>
                  <th className="px-4 py-3 text-left font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{ticket.title}</p>
                      <p className="text-sm text-gray-500"># {ticket.id.substring(0, 8)}</p>
                    </td>
                    <td className="px-4 py-3 text-sm">{ticket.customer_name || 'N/A'}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="px-4 py-3 text-sm">{formatDate(ticket.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/admin/tickets/${ticket.id}`}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                      >
                        View
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No tickets found</p>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className={`inline-block ${color} p-3 rounded-lg mb-3`}>
        <span className="text-white text-2xl font-bold">{value}</span>
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
}
