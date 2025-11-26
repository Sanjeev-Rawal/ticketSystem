# Backend Development Guide

## Project Overview

The backend is a Node.js/Express API server handling authentication, ticket management, and admin functions.

## Getting Started

### Installation

```bash
cd backend
npm install
npm run dev
```

Server runs on `http://localhost:3001`

## Project Structure

```
src/
├── routes/              # API route handlers
│   ├── auth.js
│   ├── tickets.js
│   ├── categories.js
│   └── admin.js
├── middleware/          # Express middleware
│   ├── auth.js
│   ├── errorHandler.js
│   └── rateLimiter.js
├── controllers/         # Route logic (extensible)
├── services/            # Business logic
│   └── supabase.js
├── utils/               # Helper functions
│   ├── jwt.js
│   └── validation.js
└── server.js            # Express app entry point
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST /signup
Create a new user account
```javascript
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "role": "customer" // or "admin"
}
```

#### POST /login
Authenticate user
```javascript
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Ticket Routes (`/api/tickets`)

#### GET /
List tickets (filtered by user role)
Query params:
- `status`: open | in_progress | resolved | closed
- `priority`: low | medium | high | critical
- `limit`: number of results
- `offset`: pagination offset

#### GET /:id
Get single ticket details

#### POST /
Create new ticket
```javascript
{
  "title": "Issue title",
  "description": "Detailed description",
  "category_id": "uuid",
  "priority": "high",
  "contact_preference": "email"
}
```

#### PUT /:id
Update ticket
```javascript
{
  "status": "in_progress",
  "priority": "critical",
  "title": "Updated title"
}
```

#### POST /:id/comments
Add comment to ticket
```javascript
{
  "message": "Comment text"
}
```

#### GET /:id/comments
Get all comments for ticket

### Admin Routes (`/api/admin`)

#### GET /dashboard
Get dashboard statistics

#### PATCH /tickets/:id/assign
Assign ticket to admin
```javascript
{
  "admin_id": "uuid"
}
```

#### GET /analytics
Get analytics data

#### GET /export/tickets?format=csv
Export tickets to CSV/JSON

### Category Routes (`/api/categories`)

#### GET /
List all categories

#### GET /:id
Get single category

#### POST /
Create category (admin only)
```javascript
{
  "name": "Category name",
  "description": "Description",
  "estimated_resolution_time": 24
}
```

## Middleware

### Authentication Middleware

```javascript
import { authMiddleware, adminMiddleware } from './middleware/auth';

// Protect route with authentication
router.get('/', authMiddleware, handler);

// Require admin role
router.delete('/', adminMiddleware, handler);
```

### Rate Limiting

Automatic rate limiting on all endpoints:
- 100 requests per 15 minutes per IP
- Tighter limits on auth routes (5 requests/15 min)

### Error Handler

Global error handling middleware catches and formats all errors.

## Validation

Using Zod for schema validation:

```javascript
import { z } from 'zod';
import { validateRequest } from '../utils/validation';

const createSchema = z.object({
  title: z.string().min(5),
  email: z.string().email()
});

router.post('/', validateRequest(createSchema), (req, res) => {
  // req.validated contains validated data
  const { title, email } = req.validated;
});
```

## JWT Authentication

### Token Generation

```javascript
import { generateToken } from '../utils/jwt';

const token = generateToken({
  id: user.id,
  email: user.email,
  role: user.role
});
```

### Token Verification

```javascript
import { verifyToken } from '../utils/jwt';

const decoded = verifyToken(token);
if (!decoded) {
  return res.status(401).json({ error: 'Invalid token' });
}
```

## Password Security

Using bcrypt for password hashing:

```javascript
import bcrypt from 'bcrypt';

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password
const isValid = await bcrypt.compare(inputPassword, hashedPassword);
```

## Supabase Integration

### Initialize Supabase

```javascript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(url, key);
```

### Query Examples

```javascript
// Insert
const { data, error } = await supabase
  .from('tickets')
  .insert({ title: 'New ticket', ... });

// Select
const { data, error } = await supabase
  .from('tickets')
  .select('*')
  .eq('status', 'open');

// Update
const { data, error } = await supabase
  .from('tickets')
  .update({ status: 'resolved' })
  .eq('id', ticketId);

// Delete
const { error } = await supabase
  .from('tickets')
  .delete()
  .eq('id', ticketId);
```

## Error Handling

### Standard Error Response

```javascript
res.status(400).json({
  error: 'Error message',
  details: [...] // For validation errors
});
```

### Try-Catch Pattern

```javascript
try {
  // Operation
} catch (error) {
  if (error.name === 'ZodError') {
    return res.status(400).json({ error: 'Validation failed' });
  }
  next(error); // Pass to error handler
}
```

## Environment Variables

Backend configuration (`.env.local`):

```
PORT=3001
NODE_ENV=development
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
JWT_SECRET=your-secret-key
```

Access:
```javascript
const port = process.env.PORT;
```

## Logging

Using Morgan for request logging:

```javascript
import morgan from 'morgan';
app.use(morgan('combined'));
```

Enable/disable per environment:
```javascript
if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
}
```

## CORS Configuration

Current setup allows all origins (development):
```javascript
app.use(cors());
```

Production setup:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

## Security Headers

Using Helmet for security headers:

```javascript
import helmet from 'helmet';
app.use(helmet());
```

## Performance Optimization

1. **Database Indexing** - Indexes on frequently queried fields
2. **Query Optimization** - Only select needed fields
3. **Caching** - Consider Redis for frequently accessed data
4. **Connection Pooling** - Use Supabase connection pooling

## Extending Routes

### Add New Route

1. Create `src/routes/newroute.js`:
```javascript
import express from 'express';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    // Logic
  } catch (error) {
    next(error);
  }
});

export default router;
```

2. Register in `src/server.js`:
```javascript
import newRoutes from './routes/newroute.js';
app.use('/api/newroute', newRoutes);
```

## Testing Endpoints

### Using Thunder Client / Postman

1. Set base URL: `http://localhost:3001`
2. Create collection with requests
3. Test each endpoint

### Example Requests

**Login:**
```
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Create Ticket:**
```
POST http://localhost:3001/api/tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Test ticket",
  "description": "This is a test ticket description with details",
  "category_id": "uuid",
  "priority": "high"
}
```

## Debugging

### Enable Debug Logging

```javascript
// Set NODE_DEBUG
process.env.DEBUG = 'ticket-system:*';

// Then use in code
console.log('Debug message');
```

### Common Issues

**CORS Errors:**
- Check frontend URL in CORS config
- Ensure headers are set correctly

**Database Connection:**
- Verify Supabase credentials
- Check network connectivity
- Test query in Supabase dashboard

**JWT Errors:**
- Verify JWT secret is set
- Check token expiration
- Ensure token is sent in correct header

## Deployment

### Environment Setup

```bash
# Production .env
PORT=3001
NODE_ENV=production
SUPABASE_URL=https://prod-project.supabase.co
SUPABASE_KEY=prod-key
JWT_SECRET=prod-secret
FRONTEND_URL=https://yourdomain.com
```

### Build & Start

```bash
npm install
npm start
```

## Monitoring

### Health Check

Endpoint: `GET /health`

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T10:00:00Z"
}
```

## Additional Resources

- [Express.js Docs](https://expressjs.com)
- [Supabase Docs](https://supabase.com/docs)
- [Node.js Docs](https://nodejs.org/docs)
- [JWT Handbook](https://auth0.com/resources/ebooks/jwt-handbook)
- [REST API Best Practices](https://restfulapi.net)
