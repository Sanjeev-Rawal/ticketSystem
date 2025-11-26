# System Architecture & Implementation Details

Complete technical documentation for the Ticket Management System.

## Table of Contents
1. [High-Level Architecture](#high-level-architecture)
2. [Frontend Architecture](#frontend-architecture)
3. [Backend Architecture](#backend-architecture)
4. [Database Design](#database-design)
5. [Security Architecture](#security-architecture)
6. [Data Flow](#data-flow)
7. [Deployment Architecture](#deployment-architecture)

---

## High-Level Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                   TICKET MANAGEMENT SYSTEM                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           PRESENTATION LAYER (Frontend)             │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │        React Components & Pages               │ │  │
│  │  │  - Customer Portal                            │ │  │
│  │  │  - Admin Dashboard                            │ │  │
│  │  │  - Authentication Screens                     │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                       ↓                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   State Management & Data Fetching            │ │  │
│  │  │  - React Query (server state)                 │ │  │
│  │  │  - React Context (auth state)                 │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                       ↓                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   API Layer                                    │ │  │
│  │  │  - Axios HTTP Client                          │ │  │
│  │  │  - Supabase JS Client                         │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓ HTTP(S)                         │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            BUSINESS LOGIC LAYER (Backend)           │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │        Express.js API Routes                  │ │  │
│  │  │  - Authentication Routes                      │ │  │
│  │  │  - Ticket Management Routes                   │ │  │
│  │  │  - Admin Routes                               │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                       ↓                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   Middleware Layer                            │ │  │
│  │  │  - Authentication/Authorization               │ │  │
│  │  │  - Request Validation                         │ │  │
│  │  │  - Rate Limiting                              │ │  │
│  │  │  - Error Handling                             │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                       ↓                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   Business Logic Services                     │ │  │
│  │  │  - User Management                            │ │  │
│  │  │  - Ticket Operations                          │ │  │
│  │  │  - Analytics & Reporting                      │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓ SQL                             │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          DATA PERSISTENCE LAYER (Database)          │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   Supabase (PostgreSQL)                        │ │  │
│  │  │  - Users Table                                 │ │  │
│  │  │  - Tickets Table                               │ │  │
│  │  │  - Comments Table                              │ │  │
│  │  │  - Categories Table                            │ │  │
│  │  │  - Status Updates Table                        │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                       ↓                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │   Storage & File Management                   │ │  │
│  │  │  - Supabase Storage (attachments)              │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Frontend Architecture

### Component Hierarchy

```
App.jsx (Root)
├── Router (React Router)
├── AuthProvider (Context)
│   └── QueryClientProvider (React Query)
│
├── Route: /
│   └── DashboardPage
│       ├── Navbar
│       ├── TicketList
│       └── CreateTicketForm
│
├── Route: /tickets/:id
│   └── TicketDetail
│       ├── Navbar
│       ├── Ticket Info
│       └── Comments Section
│
├── Route: /admin
│   └── AdminPage
│       ├── Navbar
│       ├── AdminTicketDashboard
│       │   ├── StatCards
│       │   └── TicketTable
│       ├── Analytics
│       └── Settings
│
├── Route: /admin/tickets/:id
│   └── AdminTicketDetail
│       ├── Navbar
│       ├── Ticket Info
│       ├── Admin Actions
│       └── Activity Log
│
├── Route: /login
│   └── LoginPage
│       └── Navbar
│
└── Route: /signup
    └── SignupPage
        └── Navbar
```

### Data Flow (Frontend)

```
User Action (e.g., Create Ticket)
          ↓
React Component (CreateTicketForm)
          ↓
React Hook Form (Form Management)
          ↓
Zod Validation (Input Validation)
          ↓
Custom Hook (useCreateTicket)
          ↓
React Query (Mutation)
          ↓
API Endpoints (axios)
          ↓
Backend API
          ↓
Response ← Query Cache
          ↓
Component Re-render
          ↓
UI Update
```

### State Management Strategy

```
Frontend State Layers:
1. Global Auth State (React Context)
   - User info
   - Auth token
   - Login/logout functions

2. Server State (React Query)
   - Tickets data
   - Comments
   - Categories
   - Automatic caching & refetching

3. Component Local State (useState)
   - Form values
   - UI state (modals, filters)
   - Loading states
```

---

## Backend Architecture

### Route Structure

```
Express App
│
├── /api/auth
│   ├── POST /signup
│   ├── POST /login
│   └── POST /logout
│
├── /api/tickets
│   ├── GET / (list with filters)
│   ├── GET /:id
│   ├── POST / (create)
│   ├── PUT /:id (update)
│   ├── POST /:id/comments
│   └── GET /:id/comments
│
├── /api/categories
│   ├── GET /
│   ├── GET /:id
│   └── POST / (admin only)
│
├── /api/admin
│   ├── GET /dashboard
│   ├── PATCH /tickets/:id/assign
│   ├── GET /analytics
│   └── GET /export/tickets
│
└── /health (health check)
```

### Middleware Pipeline

```
Incoming Request
    ↓
Helmet (Security Headers)
    ↓
Morgan (Logging)
    ↓
CORS Middleware
    ↓
Body Parser (JSON)
    ↓
Rate Limiter
    ↓
Route Handler
    ├─ Auth Middleware (if needed)
    ├─ Admin Middleware (if needed)
    ├─ Validation Middleware (if needed)
    └─ Controller Logic
    ↓
Response
    ↓
Error Handler (if error)
    ↓
Client
```

### Service Architecture

```
Controllers
    ↓
Services
├── User Service
│   ├── createUser()
│   ├── findUser()
│   └── validatePassword()
│
├── Ticket Service
│   ├── createTicket()
│   ├── getTickets()
│   ├── updateTicket()
│   └── deleteTicket()
│
├── Comment Service
│   ├── addComment()
│   └── getComments()
│
└── Admin Service
    ├── getDashboard()
    ├── getAnalytics()
    └── exportTickets()
    ↓
Supabase Client
    ↓
PostgreSQL Database
```

---

## Database Design

### Entity Relationship Diagram

```
┌─────────────────┐
│     Users       │
├─────────────────┤
│ id (PK)         │
│ email (UNIQUE)  │
│ password        │
│ name            │
│ role            │
│ created_at      │
└─────────────────┘
    ↑         ↑
    │         │
    │ (1:N)   │ (1:N)
    │         │
┌─────────────────┐        ┌──────────────────┐
│    Tickets      │────────│   Categories     │
├─────────────────┤        ├──────────────────┤
│ id (PK)         │        │ id (PK)          │
│ title           │        │ name             │
│ description     │        │ description      │
│ status          │        │ estimated_time   │
│ priority        │        │ created_at       │
│ customer_id (FK)│        └──────────────────┘
│ admin_id (FK)   │
│ category_id (FK)│
│ created_at      │
│ updated_at      │
└─────────────────┘
    ↓ (1:N)
┌─────────────────┐
│    Comments     │
├─────────────────┤
│ id (PK)         │
│ ticket_id (FK)  │
│ user_id (FK)    │
│ message         │
│ created_at      │
└─────────────────┘

┌──────────────────────┐
│  Status Updates      │
├──────────────────────┤
│ id (PK)              │
│ ticket_id (FK)       │
│ old_status           │
│ new_status           │
│ updated_by (FK)      │
│ notes                │
│ created_at           │
└──────────────────────┘
```

### Indexing Strategy

```
Tickets Table Indexes:
├── PRIMARY KEY: id
├── FOREIGN KEY: customer_id
├── FOREIGN KEY: assigned_admin_id
├── FOREIGN KEY: category_id
├── INDEX: status (for filtering)
├── INDEX: priority (for sorting)
├── INDEX: created_at (for sorting)
└── COMPOSITE INDEX: (status, priority, created_at)

Comments Table Indexes:
├── PRIMARY KEY: id
├── FOREIGN KEY: ticket_id
├── FOREIGN KEY: user_id
└── INDEX: ticket_id (for retrieval)

Users Table Indexes:
├── PRIMARY KEY: id
└── UNIQUE INDEX: email
```

---

## Security Architecture

### Authentication Flow

```
User Login
    ↓
Validate Credentials
    ├── Find user by email
    ├── Compare password (bcrypt)
    └── Issue JWT token
    ↓
JWT Token
├── Header: Algorithm & Type
├── Payload: User ID, Email, Role, Exp
└── Signature: HMAC-SHA256
    ↓
Client Storage (localStorage)
    ↓
Include in Every Request
    ├── Authorization: Bearer <token>
    └── Verified by authMiddleware
    ↓
Token Validation
├── Verify signature
├── Check expiration
├── Extract user info
└── Attach to req.user
```

### Authorization Levels

```
Public Routes:
├── GET /categories
├── POST /auth/signup
└── POST /auth/login

Customer Routes (authMiddleware):
├── GET /tickets (own tickets)
├── POST /tickets
├── GET /tickets/:id
├── PUT /tickets/:id
├── POST /tickets/:id/comments
└── GET /tickets/:id/comments

Admin Routes (adminMiddleware):
├── GET /admin/dashboard
├── GET /admin/analytics
├── PATCH /admin/tickets/:id/assign
├── GET /admin/export/tickets
└── POST /categories (create)

Row-Level Security (Database):
├── Users see only their tickets
├── Admins see all tickets
└── Comments visible based on ticket access
```

### Password Security

```
User Input Password
    ↓
bcrypt.hash(password, saltRounds=10)
    ├── Generate random salt
    ├── Hash password with salt
    └── Store hash
    ↓
Database Storage
    ↓
On Login:
    ├── Retrieve hash from DB
    ├── bcrypt.compare(inputPassword, hash)
    └── Return true/false
```

### Data Protection

```
In Transit:
├── HTTPS/TLS Encryption
├── JWT Token (signed)
└── Secure headers

At Rest:
├── PostgreSQL Encryption
├── Secure password hashing
└── Sensitive fields encrypted

Access Control:
├── Authentication (who are you?)
├── Authorization (what can you do?)
├── Row-Level Security (what data can you see?)
└── Rate Limiting (prevent abuse)
```

---

## Data Flow

### Complete Ticket Creation Flow

```
FRONTEND:
1. User fills CreateTicketForm
                ↓
2. React Hook Form validates input
                ↓
3. Zod schema validates structure
                ↓
4. useCreateTicket hook called
                ↓
5. React Query mutation initiated
                ↓
6. Axios sends POST request
    POST /api/tickets
    Headers: Authorization: Bearer <token>
    Body: { title, description, category_id, priority, ... }
                ↓
BACKEND:
7. Express route handler receives request
                ↓
8. Middleware chain:
   ├── Parse JSON body
   ├── Authenticate (verify JWT)
   └── Validate request (Zod schema)
                ↓
9. validateRequest middleware runs schema
                ↓
10. authMiddleware verifies token
    ├── Extract token from header
    ├── Verify signature & expiration
    └── Attach user info to req
                ↓
11. Route handler executes:
    const { title, description, ... } = req.validated;
    const { id: userId } = req.user;
                ↓
12. Create ticket in database:
    supabase.from('tickets').insert({
      title,
      description,
      category_id,
      priority,
      customer_id: userId,
      status: 'open'
    })
                ↓
DATABASE:
13. PostgreSQL executes INSERT
                ↓
14. Trigger fires (if any)
                ↓
15. Return created ticket data
                ↓
BACKEND:
16. Format response:
    res.status(201).json({
      message: 'Ticket created',
      ticket: { ... }
    })
                ↓
FRONTEND:
17. Axios receives response
                ↓
18. React Query updates cache
                ↓
19. Component re-renders
                ↓
20. UI updates with new ticket
                ↓
21. Success toast notification
                ↓
22. Form resets
```

---

## Deployment Architecture

### Development Environment

```
Developer Machine
├── Frontend (npm run dev)
│   └── Vite Dev Server - localhost:5173
├── Backend (npm run dev)
│   └── Express + Nodemon - localhost:3001
└── Database (Supabase)
    └── Cloud hosted
```

### Production Environment

```
┌─────────────────────────────────────────────┐
│          Production Deployment               │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │       Frontend (Vercel/Netlify)     │   │
│  │  ├── CDN Distribution               │   │
│  │  ├── Auto Scaling                   │   │
│  │  ├── SSL/TLS Certificates           │   │
│  │  └── Environment Variables          │   │
│  │      ├── VITE_SUPABASE_URL          │   │
│  │      ├── VITE_SUPABASE_ANON_KEY     │   │
│  │      └── VITE_API_BASE_URL          │   │
│  └─────────────────────────────────────┘   │
│                    ↓ HTTPS                  │
│  ┌─────────────────────────────────────┐   │
│  │     Backend (Railway/Render)        │   │
│  │  ├── Node.js Runtime                │   │
│  │  ├── Auto Scaling                   │   │
│  │  ├── SSL/TLS Certificates           │   │
│  │  ├── Environment Variables          │   │
│  │  │   ├── SUPABASE_URL               │   │
│  │  │   ├── SUPABASE_KEY               │   │
│  │  │   ├── JWT_SECRET                 │   │
│  │  │   └── NODE_ENV=production        │   │
│  │  └── Process Manager (PM2)          │   │
│  └─────────────────────────────────────┘   │
│                    ↓ SQL                    │
│  ┌─────────────────────────────────────┐   │
│  │    Database (Supabase Cloud)        │   │
│  │  ├── PostgreSQL Instance            │   │
│  │  ├── Automated Backups              │   │
│  │  ├── Point-in-time Recovery         │   │
│  │  ├── Monitoring & Alerts            │   │
│  │  ├── Row-Level Security             │   │
│  │  └── Vector Extensions (for AI)     │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │      Additional Services            │   │
│  │  ├── Email Service (SendGrid)       │   │
│  │  ├── SMS Service (Twilio)           │   │
│  │  ├── Storage (Supabase/S3)          │   │
│  │  ├── Analytics (Mixpanel/Segment)   │   │
│  │  └── Error Tracking (Sentry)        │   │
│  └─────────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
```

### CI/CD Pipeline

```
Code Push to GitHub
    ↓
GitHub Actions Workflow
    ├── Run Tests
    ├── Lint Code
    ├── Build Frontend
    │   └── npm run build
    ├── Build Backend
    │   └── npm install
    └── Run Checks
    ↓
If All Pass:
    ├── Deploy Frontend → Vercel
    │   └── Auto-deploy on push
    ├── Deploy Backend → Railway
    │   └── Docker containerization
    └── Database Migrations → Supabase
    ↓
If Any Fail:
    └── Notify Developer
```

---

## Performance Optimization

### Frontend Optimization

```
Code Splitting:
├── Route-based splitting (automatic with Vite)
├── Component lazy loading
└── Bundle analysis

Caching:
├── Browser cache (service worker)
├── React Query cache
├── Local storage (auth token)
└── CDN caching

Asset Optimization:
├── Image compression
├── CSS minification
├── JavaScript minification
└── Tree shaking (unused code removal)

Network:
├── HTTP/2 multiplexing
├── Gzip compression
└── Request debouncing/throttling
```

### Backend Optimization

```
Database:
├── Query optimization
├── Connection pooling
├── Caching layer (Redis)
└── Database indexing

API:
├── Request compression
├── Response pagination
├── Field selection (only needed fields)
└── Rate limiting

Infrastructure:
├── Load balancing
├── Auto scaling
├── Container optimization
└── Resource monitoring
```

---

## Monitoring & Observability

```
Application Monitoring:
├── Error Tracking (Sentry)
├── Performance Monitoring (New Relic/DataDog)
├── Log Aggregation (Logstash/Datadog)
└── Uptime Monitoring (Uptime Robot)

Business Metrics:
├── User Engagement
├── Feature Usage
├── Ticket Resolution Time
└── Customer Satisfaction

Infrastructure Metrics:
├── CPU Usage
├── Memory Usage
├── Network I/O
├── Database Query Performance
└── Error Rates
```

---

## Scalability Path

```
Phase 1: Single Server
└── Current architecture

Phase 2: Horizontal Scaling
├── Load balancer
├── Multiple backend instances
├── Redis caching layer
└── Database read replicas

Phase 3: Microservices
├── Auth Service
├── Ticket Service
├── Notification Service
├── Analytics Service
└── Admin Service

Phase 4: Global Distribution
├── Multi-region deployment
├── CDN edge locations
├── Database replication
└── Event streaming
```

---

This architecture supports the current application and provides a roadmap for growth and scaling.
