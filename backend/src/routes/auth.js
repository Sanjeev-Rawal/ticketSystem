import express from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import { supabase } from '../services/supabase.js';
import { generateToken } from '../utils/jwt.js';
import { validateRequest } from '../utils/validation.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  role: z.enum(['customer', 'admin']).default('customer'),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post('/signup', authLimiter, validateRequest(signupSchema), async (req, res, next) => {
  try {
    const { email, password, name, role } = req.validated;

    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const { data: user, error } = await supabase
      .from('users')
      .insert({
        email,
        password: hashedPassword,
        name,
        role,
      })
      .select();

    if (error) throw error;

    const token = generateToken({
      id: user[0].id,
      email,
      role,
    });

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user[0].id,
        email,
        name,
        role,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', authLimiter, validateRequest(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.validated;

    // Find user
    const { data: users } = await supabase.from('users').select('*').eq('email', email);

    if (!users || users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
