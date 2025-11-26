import { useTickets } from '../../hooks/useTickets';
import { SkeletonLoader } from '../common/Loaders';
import { StatusBadge, PriorityBadge } from '../common/Badges';
import { formatDate } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';

export function TicketList() {
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const { data: tickets, isLoading } = useTickets(filters);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    handleFilterChange('search', e.target.value);
  };

  if (isLoading) return <SkeletonLoader />;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">My Tickets</h2>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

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
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        {/* Ticket List */}
        {tickets && tickets.length > 0 ? (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="block p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-300 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg text-gray-900">{ticket.title}</h3>
                      <StatusBadge status={ticket.status} />
                    </div>
                    <p className="text-gray-600 mb-3">{ticket.description.substring(0, 100)}...</p>
                    <div className="flex flex-wrap gap-2 items-center">
                      <PriorityBadge priority={ticket.priority} />
                      <span className="text-sm text-gray-500">#{ticket.id.substring(0, 8)}</span>
                      <span className="text-sm text-gray-500">Created {formatDate(ticket.created_at)}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No tickets found. Create one to get started!</p>
        )}
      </div>
    </div>
  );
}
