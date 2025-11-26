import { useTicket, useUpdateTicket } from '../../hooks/useTickets';
import { useParams } from 'react-router-dom';
import { LoadingSpinner } from '../common/Loaders';
import { StatusBadge, PriorityBadge } from '../common/Badges';
import { formatDateTime } from '../../utils/helpers';
import { useState } from 'react';

export function AdminTicketDetail() {
  const { id } = useParams();
  const { data: ticket, isLoading } = useTicket(id);
  const updateTicket = useUpdateTicket();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(null);

  if (isLoading) return <LoadingSpinner />;

  if (!ticket) {
    return <div className="text-center py-8">Ticket not found</div>;
  }

  const handleStatusChange = async (newStatus) => {
    try {
      await updateTicket.mutateAsync({
        id,
        data: { status: newStatus },
      });
    } catch (err) {
      console.error('Failed to update ticket:', err);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Ticket Header */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold">{ticket.title}</h1>
          <div className="flex gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-6">
          <div>
            <p className="font-semibold">Ticket ID</p>
            <p>#{ticket.id.substring(0, 8)}</p>
          </div>
          <div>
            <p className="font-semibold">Customer</p>
            <p>{ticket.customer_name || 'Unknown'}</p>
          </div>
          <div>
            <p className="font-semibold">Created</p>
            <p>{formatDateTime(ticket.created_at)}</p>
          </div>
          <div>
            <p className="font-semibold">Last Updated</p>
            <p>{formatDateTime(ticket.updated_at)}</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-gray-700">{ticket.description}</p>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-6">Admin Actions</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Update Status</label>
            <div className="flex gap-2 flex-wrap">
              {['open', 'in_progress', 'resolved', 'closed'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={ticket.status === status || updateTicket.isPending}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    ticket.status === status
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  } disabled:opacity-50`}
                >
                  {status.replace('_', ' ').toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Assign To</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option value="">Select an admin</option>
              <option value="admin1">Admin 1</option>
              <option value="admin2">Admin 2</option>
              <option value="admin3">Admin 3</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Add Internal Note</label>
            <textarea
              placeholder="Add notes visible only to admins"
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Escalate
            </button>
            <button className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
              Send Template Response
            </button>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-6">Activity History</h2>
        <div className="space-y-4">
          <p className="text-gray-500 text-center py-4">Activity log will display here</p>
        </div>
      </div>
    </div>
  );
}
