import express from 'express';
import { z } from 'zod';
import { supabase } from '../services/supabase.js';
import { authMiddleware } from '../middleware/auth.js';
import { validateRequest, validateQuery } from '../utils/validation.js';

const router = express.Router();

const createTicketSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  category_id: z.string().uuid(),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  contact_preference: z.enum(['email', 'phone']).optional(),
});

const ticketFilterSchema = z.object({
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  limit: z.coerce.number().default(10),
  offset: z.coerce.number().default(0),
});

// Get all tickets (customer: own tickets, admin: all)
router.get('/', authMiddleware, validateQuery(ticketFilterSchema), async (req, res, next) => {
  try {
    let query = supabase.from('tickets').select('*');

    // Filter by customer if not admin
    if (req.user.role === 'customer') {
      query = query.eq('customer_id', req.user.id);
    }

    if (req.validated.status) {
      query = query.eq('status', req.validated.status);
    }

    if (req.validated.priority) {
      query = query.eq('priority', req.validated.priority);
    }

    query = query
      .order('created_at', { ascending: false })
      .range(req.validated.offset, req.validated.offset + req.validated.limit - 1);

    const { data, error } = await query;

    if (error) throw error;

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Get single ticket
router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    let query = supabase.from('tickets').select('*').eq('id', id);

    // Check access
    if (req.user.role === 'customer') {
      query = query.eq('customer_id', req.user.id);
    }

    const { data, error } = await query.single();

    if (error || !data) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Create ticket
router.post('/', authMiddleware, validateRequest(createTicketSchema), async (req, res, next) => {
  try {
    const { title, description, category_id, priority, contact_preference } = req.validated;

    const { data, error } = await supabase
      .from('tickets')
      .insert({
        title,
        description,
        category_id,
        priority,
        contact_preference: contact_preference || 'email',
        customer_id: req.user.id,
        status: 'open',
      })
      .select();

    if (error) throw error;

    res.status(201).json({
      message: 'Ticket created successfully',
      ticket: data[0],
    });
  } catch (error) {
    next(error);
  }
});

// Update ticket
router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Verify ownership or admin
    const { data: ticket } = await supabase
      .from('tickets')
      .select('customer_id')
      .eq('id', id)
      .single();

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    if (req.user.role === 'customer' && ticket.customer_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { data, error } = await supabase.from('tickets').update(updates).eq('id', id);

    if (error) throw error;

    res.json({ message: 'Ticket updated', ticket: data[0] });
  } catch (error) {
    next(error);
  }
});

// Add comment
router.post('/:id/comments', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const { data, error } = await supabase.from('comments').insert({
      ticket_id: id,
      user_id: req.user.id,
      message,
    });

    if (error) throw error;

    res.status(201).json({
      message: 'Comment added',
      comment: data[0],
    });
  } catch (error) {
    next(error);
  }
});

// Get comments
router.get('/:id/comments', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('ticket_id', id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    next(error);
  }
});

export default router;
