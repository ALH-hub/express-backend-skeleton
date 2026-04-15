# API Documentation

Complete API reference and usage examples.

## Base URL

Development: `http://localhost:3000`

## Endpoints

### Health Check

```
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "API is healthy",
  "timestamp": "2026-04-15T10:00:00Z",
  "environment": "development"
}
```

### Users

#### Create User

```
POST /api/users
Content-Type: application/json
```

Request:

```json
{
  "email": "user@example.com",
  "name": "John Doe"
}
```

Response (201):

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "clm1abc123",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2026-04-15T10:00:00Z",
    "updatedAt": "2026-04-15T10:00:00Z"
  }
}
```

#### List Users

```
GET /api/users
```

Response:

```json
{
  "success": true,
  "data": [
    {
      "id": "clm1abc123",
      "email": "user@example.com",
      "name": "John Doe"
    }
  ],
  "count": 1
}
```

#### Get User

```
GET /api/users/:id
```

Response:

```json
{
  "success": true,
  "data": {
    "id": "clm1abc123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### Update User

```
PUT /api/users/:id
Content-Type: application/json
```

Request (partial):

```json
{
  "name": "Jane Doe"
}
```

Response:

```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "clm1abc123",
    "email": "user@example.com",
    "name": "Jane Doe"
  }
}
```

#### Delete User

```
DELETE /api/users/:id
```

Response:

```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

## Error Responses

### Validation Error (400)

```json
{
  "success": false,
  "message": "Validation error",
  "details": {
    "email": ["Invalid email"]
  }
}
```

### Not Found (404)

```json
{
  "success": false,
  "message": "User not found"
}
```

### Server Error (500)

```json
{
  "success": false,
  "message": "Internal server error"
}
```

## Rate Limiting

- 100 requests per minute per IP
- Headers included in response:
  - `RateLimit-Limit`
  - `RateLimit-Remaining`
  - `RateLimit-Reset`

## Examples

### cURL

```bash
# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test"}'

# List users
curl http://localhost:3000/api/users

# Get user
curl http://localhost:3000/api/users/clm1abc123

# Update user
curl -X PUT http://localhost:3000/api/users/clm1abc123 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

# Delete user
curl -X DELETE http://localhost:3000/api/users/clm1abc123
```

### JavaScript/Fetch

```javascript
// Create user
const response = await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    name: 'Test User',
  }),
});
const data = await response.json();
```

### Python Requests

```python
import requests

# Create user
response = requests.post('http://localhost:3000/api/users', json={
    'email': 'test@example.com',
    'name': 'Test User'
})
print(response.json())
```

## Security Notes

- All responses include security headers (Helmet)
- Input validated with Zod
- Rate limiting prevents abuse
- CORS configured per environment
- Stack traces hidden in production

## Response Format

All endpoints return consistent format:

```json
{
  "success": boolean,
  "message": "optional message",
  "data": "optional data",
  "details": "optional error details"
}
```

## Status Codes

- 200: Success
- 201: Created
- 400: Bad request/validation error
- 401: Unauthorized
- 403: Forbidden
- 404: Not found
- 429: Rate limit exceeded
- 500: Server error

## Documentation UI

Interactive documentation available at:

```
http://localhost:3000/api/docs
```

Powered by Swagger UI.
