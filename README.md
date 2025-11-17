# User Service API

Microservice handling user authentication and profile management.

## Dependencies

This service depends on:
- `@qodo-test/shared-models` - Shared data models and validation

## Setup

```bash
npm install
npm start
```

## API Endpoints

### POST /api/users
Create a new user account.

**Request body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### GET /api/users/:id
Get user profile by ID.

**Response:**
```json
{
  "id": "user_123",
  "username": "johndoe",
  "email": "john@example.com",
  "memberSince": "2024-01-01T00:00:00.000Z",
  "lastUpdated": "2024-01-01T00:00:00.000Z"
}
```

### PUT /api/users/:id
Update user profile.

**Request body:**
```json
{
  "username": "johndoe_updated",
  "email": "newemail@example.com"
}
```

### GET /api/users
Get all users (admin only).

## Environment Variables

- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - Secret key for JWT tokens
- `DATABASE_URL` - Database connection string

## Architecture

This service uses the shared-models library for:
- User data validation
- User data sanitization
- Consistent data structures across services
