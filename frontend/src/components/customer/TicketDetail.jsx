import { useTicket, useAddComment } from '../../hooks/useTickets';
import { useParams } from 'react-router-dom';
import { LoadingSpinner } from '../common/Loaders';
import { StatusBadge, PriorityBadge } from '../common/Badges';
import { formatDateTime } from '../../utils/helpers';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { commentSchema } from '../../schemas';
import { useState } from 'react';

export function TicketDetail() {
  const { id } = useParams();
  const { data: ticket, isLoading } = useTicket(id);
  const addComment = useAddComment();
  const [comments, setComments] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(commentSchema),
  });

  const onSubmitComment = async (data) => {
    try {
      await addComment.mutateAsync({ ticketId: id, comment: data.message });
      reset();
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (!ticket) {
    return <div className="text-center py-8">Ticket not found</div>;
  }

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
            <p className="font-semibold">Created</p>
            <p>{formatDateTime(ticket.created_at)}</p>
          </div>
          <div>
            <p className="font-semibold">Last Updated</p>
            <p>{formatDateTime(ticket.updated_at)}</p>
          </div>
          {ticket.resolved_at && (
            <div>
              <p className="font-semibold">Resolved</p>
              <p>{formatDateTime(ticket.resolved_at)}</p>
            </div>
          )}
        </div>

        <div className="border-t pt-6">
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-gray-700">{ticket.description}</p>
        </div>

        {ticket.attachments && ticket.attachments.length > 0 && (
          <div className="border-t mt-6 pt-6">
            <h2 className="font-semibold mb-2">Attachments</h2>
            <div className="space-y-2">
              {ticket.attachments.map((attachment, idx) => (
                <a
                  key={idx}
                  href={attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-2"
                >
                  📎 {attachment.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-6">Comments</h2>

        {/* Comments List */}
        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="text-sm text-gray-600">{formatDateTime(comment.created_at)}</p>
                <p className="text-gray-900">{comment.message}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No comments yet</p>
          )}
        </div>

        {/* Add Comment */}
        <form onSubmit={handleSubmit(onSubmitComment)} className="border-t pt-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Add a Comment</label>
            <textarea
              {...register('message')}
              placeholder="Share your thoughts or provide additional information"
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            disabled={addComment.isPending}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {addComment.isPending ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      </div>
    </div>
  );
}
