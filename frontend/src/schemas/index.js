import { z } from 'zod';

// Auth Schemas
export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['customer', 'admin']).default('customer'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Ticket Schemas
export const createTicketSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category_id: z.string().uuid('Invalid category'),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  contact_preference: z.enum(['email', 'phone']).optional(),
});

export const updateTicketSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().min(20).optional(),
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  assigned_admin_id: z.string().uuid().nullable().optional(),
});

export const ticketFilterSchema = z.object({
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  category_id: z.string().uuid().optional(),
  search: z.string().optional(),
  page: z.number().default(1),
  limit: z.number().default(10),
});

// Comment Schema
export const commentSchema = z.object({
  message: z.string().min(1, 'Comment cannot be empty').max(5000, 'Comment is too long'),
});

// Category Schema
export const categorySchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  description: z.string().min(10).optional(),
  estimated_resolution_time: z.number().positive().optional(),
});
