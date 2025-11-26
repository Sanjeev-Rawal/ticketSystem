# Quick Start Guide - Ticket Management System

Get up and running in 5 minutes!

## Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account (free at supabase.com)
- A code editor (VS Code recommended)

## Phase 1: Supabase Setup (5 min)

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login
3. Click "New Project"
4. Fill in project details
5. Wait for project to initialize (2-3 min)

### 1.2 Get Your Credentials
1. Go to **Settings > API**
2. Copy:
   - **Project URL** → Save as `SUPABASE_URL`
   - **Anon Key** → Save as `VITE_SUPABASE_ANON_KEY` (for frontend)
   - **Service Role Key** → Save as `SUPABASE_KEY` (for backend)

### 1.3 Create Database Tables
1. Go to **SQL Editor**
2. Copy-paste content from `/docs/DATABASE_SCHEMA.md`
3. Click "Run"
4. Wait for success message

## Phase 2: Frontend Setup (3 min)

### 2.1 Install Dependencies
```bash
cd frontend
npm install
```

### 2.2 Configure Environment
1. Copy `.env.example` to `.env.local`
2. Update with your Supabase credentials:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=http://localhost:3001/api
```

### 2.3 Start Dev Server
```bash
npm run dev
```
Access at `http://localhost:5173`

## Phase 3: Backend Setup (3 min)

### 3.1 Install Dependencies
```bash
cd ../backend
npm install
```

### 3.2 Configure Environment
1. Copy `.env.example` to `.env.local`
2. Update with your Supabase credentials:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
JWT_SECRET=any-random-secret-key
PORT=3001
```

### 3.3 Start Dev Server
```bash
npm run dev
```
Server runs on `http://localhost:3001`

## Phase 4: Test the System (2 min)

### 4.1 Sign Up
1. Go to frontend (localhost:5173)
2. Click "Sign Up"
3. Create account with:
   - Email: test@example.com
   - Password: Test123456
   - Role: Customer

### 4.2 Create Ticket
1. Go to "Create Ticket" tab
2. Fill form:
   - Title: "Test Issue"
   - Description: "This is a test ticket to verify the system is working"
   - Category: Select any
   - Priority: High
3. Click "Create Ticket"

### 4.3 View Ticket
1. Go to "My Tickets" tab
2. See your created ticket
3. Click on it to view details

### 4.4 Admin Panel
1. Sign up as Admin (set role to "admin")
2. Go to `/admin`
3. See all tickets in dashboard

## Available URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3001 |
| Supabase Dashboard | https://supabase.com |
| Health Check | http://localhost:3001/health |

## Project Structure Overview

```
ticket-system/
├── frontend/          # React + Vite app
├── backend/           # Node.js + Express API
└── docs/              # Documentation
```

## Key Features Implemented

✅ **Authentication**
- User signup/login
- Role-based access (Customer/Admin)
- JWT token management

✅ **Customer Features**
- Create tickets
- View personal tickets
- Filter by status/priority
- Add comments
- Real-time updates

✅ **Admin Features**
- View all tickets
- Manage ticket status
- Assign tickets
- View analytics
- Export functionality

## Common Commands

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

### Backend
```bash
npm run dev      # Start dev server with nodemon
npm start        # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## Troubleshooting

### Port Already in Use
```bash
# Frontend: Use different port
npm run dev -- --port 5174

# Backend: Update .env.local PORT=3002
```

### Supabase Connection Error
- Verify credentials in `.env.local`
- Check Supabase project is running
- Test connectivity in Supabase dashboard

### CORS Error
- Ensure backend is running
- Check `VITE_API_BASE_URL` matches backend
- Verify CORS middleware in backend

### Module Not Found
```bash
rm -rf node_modules
npm install
```

## Next Steps

1. **Read Documentation**
   - `/docs/README.md` - Full system overview
   - `/docs/FRONTEND.md` - Frontend guide
   - `/docs/BACKEND.md` - Backend guide
   - `/docs/DATABASE_SCHEMA.md` - Database setup

2. **Customize & Extend**
   - Add email notifications
   - Implement file attachments
   - Add real-time notifications
   - Create advanced analytics

3. **Deploy**
   - Frontend: Vercel, Netlify, or similar
   - Backend: Railway, Render, Heroku
   - Database: Already managed by Supabase

## Architecture Overview

```
┌─────────────────────────────────────────────────┐
│           TICKET MANAGEMENT SYSTEM              │
├─────────────────────────────────────────────────┤
│                                                 │
│  Frontend (React + Vite)                       │
│  ├── Customer Portal                           │
│  │   ├── Ticket Creation                       │
│  │   ├── Ticket List & Search                  │
│  │   └── Ticket Details & Comments             │
│  │                                              │
│  └── Admin Dashboard                           │
│      ├── All Tickets Management                │
│      ├── Status & Assignment                   │
│      └── Analytics & Reports                   │
│                                                 │
├─────────────────────────────────────────────────┤
│                                                 │
│  Backend API (Node.js + Express)              │
│  ├── /api/auth (Login/Signup)                  │
│  ├── /api/tickets (CRUD)                       │
│  ├── /api/categories (Lookup)                  │
│  └── /api/admin (Dashboard/Analytics)          │
│                                                 │
├─────────────────────────────────────────────────┤
│                                                 │
│  Database (Supabase - PostgreSQL)             │
│  ├── Users (Customers & Admins)                │
│  ├── Tickets (Issues & Requests)               │
│  ├── Comments (Discussions)                    │
│  ├── Categories (Ticket Types)                 │
│  └── Status Updates (Audit Trail)              │
│                                                 │
└─────────────────────────────────────────────────┘
```

## Support & Resources

### Official Docs
- [React](https://react.dev)
- [Express.js](https://expressjs.com)
- [Supabase](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

### Communities
- React Docs (react.dev)
- Stack Overflow
- GitHub Issues
- Supabase Discord

## Security Checklist

Before going to production:

- [ ] Change JWT_SECRET to strong random value
- [ ] Enable HTTPS
- [ ] Set FRONTEND_URL in CORS config
- [ ] Enable Row-Level Security in Supabase
- [ ] Set secure environment variables
- [ ] Enable rate limiting
- [ ] Add input validation
- [ ] Set up logging/monitoring
- [ ] Create backup strategy
- [ ] Review security headers

## Performance Tips

1. **Frontend**
   - Enable code splitting (default in Vite)
   - Use React.lazy for large components
   - Optimize images
   - Use Lighthouse for audits

2. **Backend**
   - Add database indexes (done)
   - Implement caching
   - Use connection pooling
   - Monitor query performance

3. **Database**
   - Use indexed columns
   - Optimize queries
   - Enable RLS (Row-Level Security)
   - Regular backups

## Development Workflow

1. **Start Both Servers**
   ```bash
   # Terminal 1 - Frontend
   cd frontend && npm run dev
   
   # Terminal 2 - Backend
   cd backend && npm run dev
   ```

2. **Make Changes**
   - Frontend: Hot-reloads automatically
   - Backend: Watches for changes with nodemon

3. **Test**
   - Manual testing in browser
   - API testing with Postman/Thunder Client

4. **Commit**
   ```bash
   git add .
   git commit -m "Feature: Add ticket creation"
   ```

## File Sizes & Performance Metrics

After `npm run build`:

Frontend bundle: ~150-200KB (gzipped)
Backend: ~2-5MB with node_modules

## License

MIT - Open source and ready to use

---

**Happy Coding! 🚀**

Need help? Check the docs folder or create an issue on GitHub!
