import express from 'express';
import { supabase } from '../services/supabase.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard stats
router.get('/dashboard', adminMiddleware, async (req, res, next) => {
  try {
    const { data: tickets } = await supabase.from('tickets').select('*');

    const stats = {
      total: tickets?.length || 0,
      open: tickets?.filter((t) => t.status === 'open').length || 0,
      inProgress: tickets?.filter((t) => t.status === 'in_progress').length || 0,
      resolved: tickets?.filter((t) => t.status === 'resolved').length || 0,
      critical: tickets?.filter((t) => t.priority === 'critical').length || 0,
    };

    res.json(stats);
  } catch (error) {
    next(error);
  }
});

// Assign ticket to admin
router.patch('/tickets/:id/assign', adminMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { admin_id } = req.body;

    const { data, error } = await supabase
      .from('tickets')
      .update({ assigned_admin_id: admin_id })
      .eq('id', id);

    if (error) throw error;

    res.json({ message: 'Ticket assigned', ticket: data[0] });
  } catch (error) {
    next(error);
  }
});

// Get analytics
router.get('/analytics', adminMiddleware, async (req, res, next) => {
  try {
    const { data: tickets } = await supabase.from('tickets').select('*');

    const analytics = {
      byCategory: tickets?.reduce((acc, t) => {
        acc[t.category_id] = (acc[t.category_id] || 0) + 1;
        return acc;
      }, {}),
      byPriority: tickets?.reduce((acc, t) => {
        acc[t.priority] = (acc[t.priority] || 0) + 1;
        return acc;
      }, {}),
      byStatus: tickets?.reduce((acc, t) => {
        acc[t.status] = (acc[t.status] || 0) + 1;
        return acc;
      }, {}),
    };

    res.json(analytics);
  } catch (error) {
    next(error);
  }
});

// Export tickets
router.get('/export/tickets', adminMiddleware, async (req, res, next) => {
  try {
    const { format } = req.query;
    const { data: tickets } = await supabase.from('tickets').select('*');

    if (format === 'csv') {
      const csv = convertToCSV(tickets);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="tickets.csv"');
      res.send(csv);
    } else {
      res.json(tickets);
    }
  } catch (error) {
    next(error);
  }
});

function convertToCSV(data) {
  if (!data || data.length === 0) return '';

  const headers = Object.keys(data[0]);
  const rows = data.map((obj) => headers.map((header) => JSON.stringify(obj[header] || '')).join(','));

  return [headers.join(','), ...rows].join('\n');
}

export default router;
