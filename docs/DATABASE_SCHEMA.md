# Database Setup Guide

## Creating Tables in Supabase

### Step 1: Access Supabase Dashboard
1. Go to https://supabase.com
2. Create a new project
3. Navigate to SQL Editor

### Step 2: Create Tables

Execute the following SQL queries in your Supabase SQL Editor:

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  role VARCHAR(50) CHECK (role IN ('customer', 'admin')) DEFAULT 'customer',
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  estimated_resolution_time INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tickets Table
CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')) DEFAULT 'open',
  priority VARCHAR(50) CHECK (priority IN ('low', 'medium', 'high', 'critical')) DEFAULT 'medium',
  category_id UUID REFERENCES categories(id),
  customer_id UUID REFERENCES users(id) NOT NULL,
  assigned_admin_id UUID REFERENCES users(id),
  contact_preference VARCHAR(50) CHECK (contact_preference IN ('email', 'phone')) DEFAULT 'email',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP
);

-- Comments Table
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Status Updates Table (Audit Trail)
CREATE TABLE status_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE NOT NULL,
  old_status VARCHAR(50),
  new_status VARCHAR(50) NOT NULL,
  updated_by UUID REFERENCES users(id),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Attachments Table
CREATE TABLE attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE NOT NULL,
  file_url VARCHAR(500),
  file_name VARCHAR(255),
  file_size INTEGER,
  file_type VARCHAR(100),
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes
CREATE INDEX idx_tickets_customer_id ON tickets(customer_id);
CREATE INDEX idx_tickets_assigned_admin_id ON tickets(assigned_admin_id);
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_category_id ON tickets(category_id);
CREATE INDEX idx_comments_ticket_id ON comments(ticket_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_status_updates_ticket_id ON status_updates(ticket_id);
CREATE INDEX idx_attachments_ticket_id ON attachments(ticket_id);
```

### Step 3: Insert Sample Categories

```sql
INSERT INTO categories (name, description, estimated_resolution_time) VALUES
  ('Technical Support', 'General technical issues and troubleshooting', 4),
  ('Billing', 'Billing and payment related issues', 2),
  ('Feature Request', 'Requests for new features or enhancements', 7),
  ('Bug Report', 'Report bugs in the system', 3),
  ('Account Management', 'Account related issues', 1);
```

### Step 4: Enable Row Level Security (RLS)

In Supabase Dashboard, navigate to Security > Policies and add:

```sql
-- Users RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Tickets RLS
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers can only see their own tickets"
ON tickets FOR SELECT
USING (auth.uid() = customer_id OR 
       EXISTS(SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Customers can only create their own tickets"
ON tickets FOR INSERT
WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Customers can only update their own tickets"
ON tickets FOR UPDATE
USING (auth.uid() = customer_id OR
       EXISTS(SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'));

-- Comments RLS
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view comments on tickets they have access to"
ON comments FOR SELECT
USING (
  EXISTS(
    SELECT 1 FROM tickets 
    WHERE tickets.id = comments.ticket_id AND 
    (tickets.customer_id = auth.uid() OR 
     EXISTS(SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'admin'))
  )
);
```

## Supabase Configuration

### Step 1: Get Your Credentials

1. Go to Supabase Dashboard > Project Settings > API
2. Copy:
   - Project URL → `SUPABASE_URL`
   - Anon Key → `VITE_SUPABASE_ANON_KEY` (frontend)
   - Service Role Key → `SUPABASE_KEY` (backend)

### Step 2: Update Environment Files

**Frontend (.env.local):**
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=http://localhost:3001/api
```

**Backend (.env.local):**
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
JWT_SECRET=your-secret-key
PORT=3001
```

## Storage Setup (for attachments)

1. Go to Supabase Dashboard > Storage
2. Create a new bucket named `ticket-attachments`
3. Make it public for file access
4. Add CORS policies as needed

## Authentication Setup

Supabase provides built-in authentication, but we're using custom JWT for this system.

To integrate with Supabase Auth:

1. Enable Email/Password auth in Supabase Dashboard
2. Update backend auth routes to use Supabase Auth SDK
3. Update frontend to use Supabase Auth context

## Troubleshooting

### Connection Issues
- Verify Supabase URL and keys
- Check network connectivity
- Ensure CORS settings are correct

### RLS Issues
- Check RLS policies are enabled
- Verify auth context
- Test policies in SQL Editor

### Performance
- Monitor query performance
- Add appropriate indexes
- Use query optimization

## References

- [Supabase Docs](https://supabase.com/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
