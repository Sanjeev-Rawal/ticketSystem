# Frontend Development Guide

## Project Overview

The frontend is a React application built with Vite, offering a modern, responsive interface for both customers and administrators.

## Getting Started

### Installation

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── admin/           # Admin-specific UI components
│   ├── common/          # Shared UI components
│   └── customer/        # Customer-specific UI components
├── context/
│   └── AuthContext.jsx  # Authentication state management
├── hooks/
│   └── useTickets.js    # Custom React hooks
├── pages/
│   ├── AdminPage.jsx
│   ├── DashboardPage.jsx
│   ├── LoginPage.jsx
│   └── SignupPage.jsx
├── schemas/
│   └── index.js         # Zod validation schemas
├── services/
│   ├── api.js           # Axios instance and interceptors
│   ├── endpoints.js     # API endpoint definitions
│   └── supabase.js      # Supabase client
├── utils/
│   └── helpers.js       # Utility functions
├── App.jsx              # Main router
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Component Architecture

### Common Components

**Navbar.jsx** - Navigation and authentication UI
- User info display
- Login/Logout buttons
- Responsive mobile menu

**Alert.jsx** - Alert notifications
- Info, success, warning, error types
- Dismissible alerts
- Customizable messaging

**Badges.jsx** - Status and priority indicators
- Priority badges (Low, Medium, High, Critical)
- Status badges (Open, In Progress, Resolved, Closed)
- Category badges

**Loaders.jsx** - Loading states
- Spinner component
- Skeleton loader

### Customer Components

**CreateTicketForm.jsx** - Ticket creation interface
- Form validation with React Hook Form
- File upload support
- Priority and category selection
- Real-time form validation

**TicketList.jsx** - Display customer's tickets
- Filterable list view
- Search functionality
- Status and priority filters
- Responsive table design

**TicketDetail.jsx** - Individual ticket view
- Full ticket information
- Comments section
- File attachments display
- Comment thread

### Admin Components

**AdminTicketDashboard.jsx** - Admin ticket overview
- Statistics cards
- Sortable/filterable table
- Bulk actions
- Export functionality

**AdminTicketDetail.jsx** - Admin ticket management
- Status update controls
- Admin assignment
- Internal notes
- Activity history

## Custom Hooks

### useTickets.js

Custom hooks for ticket management:

```javascript
// Fetch all tickets
useTickets(filters)

// Fetch single ticket
useTicket(id)

// Create ticket
useCreateTicket()

// Update ticket
useUpdateTicket()

// Add comment
useAddComment()
```

Example usage:
```jsx
const { data: tickets, isLoading } = useTickets({ status: 'open' });
```

## State Management

### Authentication (React Context)

```javascript
// In any component
const { user, loading, error, login, signup, logout } = useAuth();

// Login
await login(email, password);

// Signup
await signup(email, password, metadata);

// Logout
await logout();
```

### Data Fetching (React Query)

Uses `@tanstack/react-query` for server state management:
- Automatic caching
- Background refetching
- Loading/error states
- Mutations

## API Integration

### Service Layer

**services/supabase.js** - Supabase client initialization
**services/api.js** - Axios instance with interceptors
**services/endpoints.js** - API endpoint definitions

### Example API Call

```javascript
import { ticketsAPI } from '@/services/endpoints';

// List tickets
const { data } = await ticketsAPI.list({ status: 'open' });

// Get single ticket
const { data } = await ticketsAPI.get(ticketId);

// Create ticket
const { data } = await ticketsAPI.create({
  title: 'New issue',
  description: '...',
  category_id: 'uuid',
  priority: 'high'
});
```

## Form Validation

Using React Hook Form + Zod:

```javascript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createTicketSchema } from '@/schemas';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(createTicketSchema)
});

const onSubmit = (data) => {
  // Form is validated and typed
  console.log(data);
};
```

## Styling with Tailwind CSS

The application uses Tailwind CSS for styling:

```jsx
// Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Content */}
</div>

// Color utilities
<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
  Click me
</button>
```

## Environment Variables

Frontend environment variables (`.env.local`):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=http://localhost:3001/api
```

Access in code:
```javascript
const url = import.meta.env.VITE_SUPABASE_URL;
```

## Error Handling

### API Errors

```javascript
try {
  const data = await ticketsAPI.create(formData);
} catch (error) {
  // Handle error
  console.error(error.response?.data?.message);
  toast.error('Failed to create ticket');
}
```

### Form Validation Errors

```jsx
{errors.title && (
  <p className="text-red-500 text-sm mt-1">
    {errors.title.message}
  </p>
)}
```

## Notifications

Using `react-hot-toast`:

```javascript
import toast from 'react-hot-toast';

toast.success('Ticket created!');
toast.error('Failed to create ticket');
toast.loading('Processing...');
```

## Performance Optimization

1. **Code Splitting** - Routes are automatically split by Vite
2. **Lazy Loading** - Components loaded on demand
3. **Query Caching** - React Query handles caching
4. **Image Optimization** - Use responsive images

## Debugging

### Browser DevTools

1. React DevTools extension for component inspection
2. Network tab to monitor API calls
3. Console for errors and warnings

### Development Mode

Enable sourcemaps:
```javascript
// vite.config.js
export default {
  build: {
    sourcemap: true
  }
}
```

## Building for Production

```bash
npm run build
npm run preview
```

Creates optimized bundle in `dist/` directory.

## Testing

### Manual Testing Checklist

- [ ] Authentication (signup, login, logout)
- [ ] Create ticket with all fields
- [ ] View ticket list and details
- [ ] Filter tickets by status/priority
- [ ] Add comments to tickets
- [ ] Update ticket status (admin only)
- [ ] Responsive design on mobile

## Common Tasks

### Adding a New Page

1. Create component in `src/pages/NewPage.jsx`
2. Add route in `App.jsx`
3. Link in navigation

### Adding a New API Endpoint

1. Define in `services/endpoints.js`
2. Create Zod schema in `schemas/index.js`
3. Use in components with hooks

### Adding a New Component

1. Create in `src/components/{category}/NewComponent.jsx`
2. Export from parent folder index
3. Import and use in pages

## Troubleshooting

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Port Already in Use

```bash
# Use different port
npm run dev -- --port 5174
```

### CORS Errors

- Check backend CORS configuration
- Ensure API URL is correct in `.env.local`

## Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Hook Form Docs](https://react-hook-form.com)
- [Zod Documentation](https://zod.dev)
