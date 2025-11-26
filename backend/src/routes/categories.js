import express from 'express';
import { z } from 'zod';
import { supabase } from '../services/supabase.js';
import { authMiddleware } from '../middleware/auth.js';
import { validateRequest } from '../utils/validation.js';

const router = express.Router();

const categorySchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  estimated_resolution_time: z.number().positive().optional(),
});

// Get all categories
router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('categories').select('*');

    if (error) throw error;

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Get category by id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Create category (admin only)
router.post('/', authMiddleware, validateRequest(categorySchema), async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { name, description, estimated_resolution_time } = req.validated;

    const { data, error } = await supabase.from('categories').insert({
      name,
      description,
      estimated_resolution_time,
    });

    if (error) throw error;

    res.status(201).json({
      message: 'Category created',
      category: data[0],
    });
  } catch (error) {
    next(error);
  }
});

export default router;
