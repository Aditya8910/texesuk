# Authentication Architecture

## Overview

The Texesuk authentication system uses JWT tokens with HTTP-only cookies for secure session management. It supports user registration, login, logout, token refresh, and role-based access control.

## Security Features

- **Argon2 Password Hashing**: Industry-standard password hashing
- **JWT Access Tokens**: Short-lived tokens (15 minutes) for API access
- **Refresh Token Rotation**: Tokens are rotated on each use
- **HTTP-only Cookies**: Secure cookie storage for refresh tokens
- **Secure Flag**: Cookies are secure in production
- **SameSite**: Lax policy to prevent CSRF

## Token Strategy

### Access Token
- Expiry: 15 minutes
- Stored in: Memory (client-side)
- Contains: userId, email, role

### Refresh Token
- Expiry: 7 days
- Stored in: HTTP-only cookie
- Rotated on each use
- Stored in database for revocation

## API Endpoints

### Public Endpoints
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Token refresh

### Protected Endpoints
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/change-password` - Change password

## Request Flow

### Registration
1. Validate input (Zod)
2. Check email uniqueness
3. Hash password with Argon2
4. Create user in database
5. Generate access + refresh tokens
6. Store refresh token in database
7. Set refresh token in HTTP-only cookie
8. Return access token + user data

### Login
1. Validate input (Zod)
2. Find user by email
3. Verify password with Argon2
4. Check account status
5. Generate access + refresh tokens
6. Store refresh token in database
7. Set refresh token in HTTP-only cookie
8. Return access token + user data

### Token Refresh
1. Read refresh token from cookie
2. Validate token exists in database
3. Check token expiry
4. Delete old token (rotation)
5. Generate new tokens
6. Store new refresh token
7. Set new cookie
8. Return new access token

### Logout
1. Read refresh token from cookie
2. Delete token from database
3. Clear cookie
4. Return success

## Middleware

### authenticateMiddleware
- Extracts Bearer token from Authorization header
- Verifies JWT signature
- Attaches userId and userRole to request
- Returns 401 if invalid

### authorizeMiddleware
- Checks user role against required roles
- Returns 403 if unauthorized
- Supports multiple role checking

## Frontend Integration

### AuthProvider
- Wraps the application
- Manages user state
- Provides login/logout/register functions
- Auto-refreshes tokens on mount

### ProtectedRoute
- Redirects to /login if not authenticated
- Redirects to /forbidden if wrong role
- Shows loading state during check

### RoleGuard
- Conditionally renders based on user role
- Supports fallback content

## Validation

All auth endpoints use Zod schemas:

- `registerSchema` - Email, password, name validation
- `loginSchema` - Email, password validation
- `changePasswordSchema` - Current + new password validation

## Error Handling

Authentication errors return consistent responses:

```json
{
  "success": false,
  "message": "Invalid credentials",
  "error": {
    "code": "AUTHENTICATION_ERROR"
  }
}
```

## Database Tables

- `users` - User accounts
- `refresh_tokens` - Refresh token storage

## Best Practices

### Do
- Use HTTPS in production
- Rotate refresh tokens
- Store tokens in HTTP-only cookies
- Validate all inputs
- Log authentication events

### Don't
- Store tokens in localStorage
- Use weak passwords
- Skip token verification
- Expose sensitive data in responses
- Use long-lived access tokens
