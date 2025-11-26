# Ticket Management System - Comprehensive Guide

A modern, scalable ticket management system built with React, Vite, Express, and Supabase.

## Table of Contents
1. [System Architecture](#system-architecture)
2. [Project Structure](#project-structure)
3. [Setup Instructions](#setup-instructions)
4. [Database Schema](#database-schema)
5. [API Documentation](#api-documentation)
6. [Development Guide](#development-guide)
7. [Deployment](#deployment)

## System Architecture

### Tech Stack

**Frontend:**
- React 18 with Vite
- React Router for navigation
- React Hook Form + Zod for validation
- React Query for data management
- Tailwind CSS for styling
- Supabase JS Client

**Backend:**
- Node.js with Express
- JWT for authentication
- Bcrypt for password hashing
- Supabase SDK

**Database:**
- Supabase (PostgreSQL)
- Real-time subscriptions
- Row-level security

### Architecture Diagram

```
┌─────────────────┐
│   React App     │
│   (Frontend)    │
└────────┬────────┘
         │
    ┌────▼─────┐
    │  Express  │
    │  Backend  │
    └────┬──────┘
         │
    ┌────▼──────────┐
    │  Supabase      │
    │  (PostgreSQL)  │
    └───────────────┘
```

## Project Structure

```
ticket-system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/          # Admin-specific components
│   │   │   ├── customer/       # Customer-facing components
│   │   │   └── common/         # Shared components
│   │   ├── context/            # React Context (Auth)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Page components
│   │   ├── schemas/            # Zod validation schemas
│   │   ├── services/           # API and Supabase clients
│   │   ├── utils/              # Helper functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/
│   ├── src/
│   │   ├── routes/             # API routes
│   │   ├── controllers/        # Route controllers
│   │   ├── middleware/         # Express middleware
│   │   ├── services/           # Business logic
│   │   ├── utils/              # Utilities
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
└── docs/
    ├── DATABASE_SCHEMA.md
    ├── API.md
    └── SETUP.md
```

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account
- Git

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_API_BASE_URL=http://localhost:3001/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Access at `http://localhost:5173`

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Supabase credentials:
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your-service-role-key
   JWT_SECRET=your-secret-key
   PORT=3001
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3001`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  role ENUM('customer', 'admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Tickets Table
```sql
CREATE TABLE tickets (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('open', 'in_progress', 'resolved', 'closed') DEFAULT 'open',
  priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
  category_id UUID REFERENCES categories(id),
  customer_id UUID REFERENCES users(id) NOT NULL,
  assigned_admin_id UUID REFERENCES users(id),
  contact_preference ENUM('email', 'phone') DEFAULT 'email',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP,
  INDEX(customer_id),
  INDEX(assigned_admin_id),
  INDEX(status),
  INDEX(priority)
);
```

### Categories Table
```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  estimated_resolution_time INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Comments Table
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY,
  ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX(ticket_id),
  INDEX(user_id)
);
```

### Status Updates Table
```sql
CREATE TABLE status_updates (
  id UUID PRIMARY KEY,
  ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE NOT NULL,
  old_status ENUM('open', 'in_progress', 'resolved', 'closed'),
  new_status ENUM('open', 'in_progress', 'resolved', 'closed') NOT NULL,
  updated_by UUID REFERENCES users(id),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX(ticket_id)
);
```

## API Documentation

### Authentication

#### Signup
```http
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "role": "customer"
}

Response: 201 Created
{
  "message": "User created successfully",
  "token": "jwt-token",
  "user": { ... }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "jwt-token",
  "user": { ... }
}
```

### Tickets

#### List Tickets
```http
GET /api/tickets?status=open&priority=high&limit=10&offset=0
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "title": "System not working",
    "description": "...",
    "status": "open",
    "priority": "high",
    "created_at": "2024-01-01T10:00:00Z",
    ...
  }
]
```

#### Get Ticket
```http
GET /api/tickets/:id
Authorization: Bearer <token>

Response: 200 OK
{ ticket object }
```

#### Create Ticket
```http
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Login issue",
  "description": "Cannot login with valid credentials...",
  "category_id": "uuid",
  "priority": "high",
  "contact_preference": "email"
}

Response: 201 Created
{ ticket object }
```

#### Update Ticket
```http
PUT /api/tickets/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in_progress",
  "priority": "critical"
}

Response: 200 OK
{ updated ticket object }
```

### Comments

#### Add Comment
```http
POST /api/tickets/:id/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "I found the issue..."
}

Response: 201 Created
{ comment object }
```

#### Get Comments
```http
GET /api/tickets/:id/comments
Authorization: Bearer <token>

Response: 200 OK
[ { comment objects } ]
```

### Admin Routes

#### Dashboard Stats
```http
GET /api/admin/dashboard
Authorization: Bearer <token>

Response: 200 OK
{
  "total": 100,
  "open": 25,
  "inProgress": 30,
  "resolved": 40,
  "critical": 5
}
```

#### Get Analytics
```http
GET /api/admin/analytics
Authorization: Bearer <token>

Response: 200 OK
{
  "byCategory": { ... },
  "byPriority": { ... },
  "byStatus": { ... }
}
```

#### Export Tickets
```http
GET /api/admin/export/tickets?format=csv
Authorization: Bearer <token>

Response: 200 OK (CSV file)
```

## Development Guide

### Adding New Features

1. **Backend**
   - Create route in `src/routes/`
   - Add controller logic in `src/controllers/`
   - Update validation schemas
   - Test with Postman/Thunder Client

2. **Frontend**
   - Create components in `src/components/`
   - Add custom hooks in `src/hooks/`
   - Update API endpoints in `src/services/endpoints.js`
   - Add Zod schemas in `src/schemas/`

### Code Structure Guidelines

- Keep components small and focused
- Use custom hooks for logic reuse
- Implement proper error handling
- Add loading states
- Validate all inputs
- Use environment variables for config

### Testing

Frontend:
```bash
npm run dev
```

Backend:
```bash
npm run dev
```

## Deployment

### Frontend Deployment (Vercel/Netlify)

1. Push to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables
4. Deploy

### Backend Deployment (Railway/Render/Heroku)

1. Push to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Database (Supabase)

Already managed by Supabase - no additional setup needed.

## Next Steps (Phase 2+)

- [ ] Real-time notifications
- [ ] Email integration (SendGrid)
- [ ] File attachments
- [ ] Advanced analytics
- [ ] Bulk actions
- [ ] Custom workflows
- [ ] AI-powered suggestions
- [ ] Mobile app

## Security Considerations

- Always use HTTPS in production
- Rotate JWT secrets regularly
- Implement rate limiting
- Validate all inputs on backend
- Use environment variables for secrets
- Enable row-level security in Supabase
- Regular security audits

## Support & Contribution

For issues, feature requests, or contributions, please refer to GitHub issues.

## License

MIT License
