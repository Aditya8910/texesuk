# Security Guidelines

## Authentication Security

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- Hashed with Argon2

### Token Security
- Access tokens: 15-minute expiry
- Refresh tokens: 7-day expiry
- Tokens rotated on each use
- Old tokens deleted immediately

### Cookie Security
- HTTP-only flag enabled
- Secure flag in production
- SameSite=Lax
- Path=/

## API Security

### Headers
- Helmet.js for security headers
- CORS configured per environment
- Content-Type validation

### Rate Limiting
- Implement rate limiting on auth endpoints
- Limit login attempts
- Block suspicious IPs

### Input Validation
- All inputs validated with Zod
- SQL injection prevented by Prisma
- XSS prevented by React

## Data Protection

### Sensitive Data
- Passwords never logged
- Tokens never exposed in responses
- Email verified before sensitive operations

### Database
- UUID primary keys
- Soft delete for important data
- Audit logging for compliance

## Frontend Security

### Token Storage
- Access token in memory only
- Refresh token in HTTP-only cookie
- Never store in localStorage

### XSS Prevention
- React escapes by default
- Avoid dangerouslySetInnerHTML
- Validate all user inputs

### CSRF Protection
- SameSite cookie policy
- CSRF tokens for forms
- Origin validation

## Deployment Security

### Environment Variables
- Never commit secrets
- Use .env files locally
- Use secret managers in production

### HTTPS
- Always use HTTPS
- HSTS headers enabled
- Secure cookie flag

### Monitoring
- Log authentication events
- Monitor failed logins
- Alert on suspicious activity

## Compliance

### GDPR
- User data export
- Right to deletion
- Consent management

### OWASP Top 10
- Injection prevention
- Broken authentication protection
- Sensitive data exposure prevention
- XML external entities prevention
- Broken access control prevention
- Security misconfiguration prevention
- Cross-site scripting prevention
- Insecure deserialization prevention
- Using components with vulnerabilities prevention
- Insufficient logging and monitoring prevention
