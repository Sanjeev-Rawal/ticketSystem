# API Testing Guide

Use this guide to test the API with Postman, Thunder Client, or cURL.

## Base URL
```
http://localhost:3001/api
```

## Authentication

After login, you'll receive a JWT token. Include it in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Test Data

### Test User - Customer
```
Email: customer@test.com
Password: Test123456
Role: customer
```

### Test User - Admin
```
Email: admin@test.com
Password: Test123456
Role: admin
```

---

## Authentication Endpoints

### 1. Sign Up

**POST** `/auth/signup`

```json
{
  "email": "customer@test.com",
  "password": "Test123456",
  "name": "John Doe",
  "role": "customer"
}
```

**Response (201)**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "customer@test.com",
    "name": "John Doe",
    "role": "customer"
  }
}
```

### 2. Login

**POST** `/auth/login`

```json
{
  "email": "customer@test.com",
  "password": "Test123456"
}
```

**Response (200)**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "customer@test.com",
    "name": "John Doe",
    "role": "customer"
  }
}
```

---

## Ticket Endpoints

### 1. Create Ticket

**POST** `/tickets`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Cannot login to my account",
  "description": "I am unable to login with my credentials. I've tried resetting my password but it's not working.",
  "category_id": "550e8400-e29b-41d4-a716-446655440000",
  "priority": "high",
  "contact_preference": "email"
}
```

**Response (201)**
```json
{
  "message": "Ticket created successfully",
  "ticket": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "title": "Cannot login to my account",
    "description": "I am unable to login with my credentials...",
    "status": "open",
    "priority": "high",
    "category_id": "550e8400-e29b-41d4-a716-446655440000",
    "customer_id": "123e4567-e89b-12d3-a456-426614174000",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

### 2. List Tickets

**GET** `/tickets?status=open&priority=high&limit=10&offset=0`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200)**
```json
[
  {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "title": "Cannot login to my account",
    "description": "I am unable to login with my credentials...",
    "status": "open",
    "priority": "high",
    "category_id": "550e8400-e29b-41d4-a716-446655440000",
    "customer_id": "123e4567-e89b-12d3-a456-426614174000",
    "assigned_admin_id": null,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
]
```

### 3. Get Single Ticket

**GET** `/tickets/650e8400-e29b-41d4-a716-446655440001`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "id": "650e8400-e29b-41d4-a716-446655440001",
  "title": "Cannot login to my account",
  "description": "I am unable to login with my credentials...",
  "status": "open",
  "priority": "high",
  "category_id": "550e8400-e29b-41d4-a716-446655440000",
  "customer_id": "123e4567-e89b-12d3-a456-426614174000",
  "assigned_admin_id": null,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

### 4. Update Ticket

**PUT** `/tickets/650e8400-e29b-41d4-a716-446655440001`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "status": "in_progress",
  "priority": "critical"
}
```

**Response (200)**
```json
{
  "message": "Ticket updated",
  "ticket": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "status": "in_progress",
    "priority": "critical",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

### 5. Add Comment

**POST** `/tickets/650e8400-e29b-41d4-a716-446655440001/comments`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "message": "I've tried the solutions from the documentation but the issue persists."
}
```

**Response (201)**
```json
{
  "message": "Comment added",
  "comment": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "ticket_id": "650e8400-e29b-41d4-a716-446655440001",
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "message": "I've tried the solutions from the documentation but the issue persists.",
    "created_at": "2024-01-15T10:40:00Z"
  }
}
```

### 6. Get Comments

**GET** `/tickets/650e8400-e29b-41d4-a716-446655440001/comments`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200)**
```json
[
  {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "ticket_id": "650e8400-e29b-41d4-a716-446655440001",
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "message": "I've tried the solutions from the documentation but the issue persists.",
    "created_at": "2024-01-15T10:40:00Z"
  }
]
```

---

## Category Endpoints

### 1. List Categories

**GET** `/categories`

**Response (200)**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Technical Support",
    "description": "General technical issues and troubleshooting",
    "estimated_resolution_time": 4,
    "created_at": "2024-01-01T00:00:00Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Billing",
    "description": "Billing and payment related issues",
    "estimated_resolution_time": 2,
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

### 2. Get Category

**GET** `/categories/550e8400-e29b-41d4-a716-446655440000`

**Response (200)**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Technical Support",
  "description": "General technical issues and troubleshooting",
  "estimated_resolution_time": 4,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### 3. Create Category (Admin Only)

**POST** `/categories`

**Headers:**
```
Authorization: Bearer <admin-token>
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Feature Request",
  "description": "Requests for new features or enhancements",
  "estimated_resolution_time": 7
}
```

**Response (201)**
```json
{
  "message": "Category created",
  "category": {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "Feature Request",
    "description": "Requests for new features or enhancements",
    "estimated_resolution_time": 7,
    "created_at": "2024-01-15T10:45:00Z"
  }
}
```

---

## Admin Endpoints

### 1. Dashboard Stats

**GET** `/admin/dashboard`

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response (200)**
```json
{
  "total": 45,
  "open": 10,
  "inProgress": 15,
  "resolved": 18,
  "critical": 2
}
```

### 2. Assign Ticket

**PATCH** `/admin/tickets/650e8400-e29b-41d4-a716-446655440001/assign`

**Headers:**
```
Authorization: Bearer <admin-token>
Content-Type: application/json
```

**Body:**
```json
{
  "admin_id": "223e4567-e89b-12d3-a456-426614174000"
}
```

**Response (200)**
```json
{
  "message": "Ticket assigned",
  "ticket": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "assigned_admin_id": "223e4567-e89b-12d3-a456-426614174000",
    "updated_at": "2024-01-15T10:50:00Z"
  }
}
```

### 3. Get Analytics

**GET** `/admin/analytics`

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response (200)**
```json
{
  "byCategory": {
    "550e8400-e29b-41d4-a716-446655440000": 15,
    "550e8400-e29b-41d4-a716-446655440001": 8,
    "550e8400-e29b-41d4-a716-446655440002": 22
  },
  "byPriority": {
    "low": 10,
    "medium": 20,
    "high": 12,
    "critical": 3
  },
  "byStatus": {
    "open": 10,
    "in_progress": 15,
    "resolved": 18,
    "closed": 2
  }
}
```

### 4. Export Tickets

**GET** `/admin/export/tickets?format=csv`

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response (200 - CSV)**
```csv
id,title,status,priority,customer_id,assigned_admin_id,created_at
650e8400-e29b-41d4-a716-446655440001,Cannot login to my account,open,high,123e4567-e89b-12d3-a456-426614174000,,2024-01-15T10:30:00Z
...
```

---

## Health Check

**GET** `/health`

**Response (200)**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:55:00Z"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation failed",
  "details": [
    {
      "code": "too_small",
      "minimum": 5,
      "type": "string",
      "path": ["title"],
      "message": "String must contain at least 5 character(s)"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "error": "Admin access required"
}
```

### 404 Not Found
```json
{
  "error": "Ticket not found"
}
```

### 429 Too Many Requests
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

### 500 Server Error
```json
{
  "error": "Internal server error",
  "message": "An error occurred"
}
```

---

## cURL Examples

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@test.com",
    "password": "Test123456"
  }'
```

### Create Ticket
```bash
curl -X POST http://localhost:3001/api/tickets \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test ticket",
    "description": "This is a test ticket description",
    "category_id": "550e8400-e29b-41d4-a716-446655440000",
    "priority": "high"
  }'
```

### List Tickets
```bash
curl -X GET "http://localhost:3001/api/tickets?status=open" \
  -H "Authorization: Bearer <token>"
```

### Add Comment
```bash
curl -X POST http://localhost:3001/api/tickets/<ticket-id>/comments \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"message": "This is a comment"}'
```

---

## Testing Workflow

1. **Sign up a customer**
   - POST /auth/signup (role: customer)
   - Save the token

2. **Get categories**
   - GET /categories
   - Save a category ID

3. **Create a ticket**
   - POST /tickets
   - Use category ID from step 2
   - Save the ticket ID

4. **Add comment**
   - POST /tickets/{ticket-id}/comments
   - Use ticket ID from step 3

5. **Sign up an admin**
   - POST /auth/signup (role: admin)
   - Save admin token

6. **View admin dashboard**
   - GET /admin/dashboard
   - Use admin token

7. **Assign ticket**
   - PATCH /admin/tickets/{ticket-id}/assign
   - Use admin token

---

## Rate Limiting

- General endpoints: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes

---

**Happy Testing! 🚀**
