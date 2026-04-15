# Development Guide

This guide provides comprehensive instructions for developing with this Express backend skeleton.

## Architecture

The application uses a layered architecture:

```
Request
  ↓
Middleware (Security, CORS, Rate Limiting)
  ↓
Routes (HTTP endpoint definitions)
  ↓
Controllers (Request/Response handling)
  ↓
Services (Business logic)
  ↓
Database (Prisma ORM)
```

## Development Workflow

### 1. Set Up

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### 2. Create Feature

Follow the seven-step pattern documented in README.md.

### 3. Code Style

- Use TypeScript for type safety
- Keep functions focused (single responsibility)
- Add JSDoc comments to exported functions
- Use kebab-case for files, camelCase for functions

### 4. Error Handling

Always delegate errors to the error middleware:

```typescript
try {
  const result = await service.doSomething();
  res.json({ success: true, data: result });
} catch (error) {
  next(error); // Pass to error handler
}
```

### 5. Validation

All external input must be validated using Zod schemas:

```typescript
const schema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});

router.post('/', validate(schema), controller.create);
```

## Database Changes

### Adding Models

1. Update `prisma/schema.prisma`
2. Run `npm run prisma:migrate`
3. Name migration descriptively

### Viewing Data

```bash
npm run prisma:studio
```

Opens GUI for browsing and modifying data.

## Middleware

### Creating Custom Middleware

```typescript
import { Request, Response, NextFunction } from 'express';

export const customMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Add logic here
  next();
};
```

### Using Middleware

In `src/main.ts`:

```typescript
app.use(customMiddleware);
app.use('/api/protected', authenticateToken, protectedRoutes);
```

## Type Safety

### Request/Response Types

```typescript
import { Request, Response, NextFunction } from 'express';

async function handler(req: Request, res: Response, next: NextFunction) {
  res.json({ success: true });
}
```

### Service Types

```typescript
export async function getUser(id: string): Promise<User> {
  return prisma.user.findUnique({ where: { id } });
}
```

## Testing Endpoints

### Using cURL

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","name":"John"}'
```

### Using Fetch

```javascript
const response = await fetch('http://localhost:3000/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@example.com', name: 'John' }),
});
const data = await response.json();
```

## Debugging

### Enable Logging

Development mode automatically enables detailed logging:

```
NODE_ENV=development npm run dev
```

### Check TypeScript

```bash
npm run build
```

## Common Tasks

### Add New Route

1. Create schema in `src/zod-schema/`
2. Create service in `src/services/`
3. Create controller in `src/controllers/`
4. Create routes in `src/routes/`
5. Register in `src/main.ts`

### Update Database Schema

1. Edit `prisma/schema.prisma`
2. Run `npm run prisma:migrate`
3. Test endpoints

### Configure CORS

Edit `.env`:

```
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
```

## Best Practices

1. Keep services focused on business logic
2. Don't expose stack traces in responses
3. Validate all external input
4. Use async/await consistently
5. Document complex logic
6. Test error scenarios

## Troubleshooting

### Port in use

```bash
lsof -i :3000
kill -9 <PID>
```

### Database errors

- Verify DATABASE_URL in .env
- Check PostgreSQL is running
- Verify credentials

### Type errors

Run `npm run build` to see all TypeScript errors.

### Module not found

Ensure imports include `.js` extension:

```typescript
import { service } from './service.js'; // Correct
```

## Resources

- [Express.js Guide](https://expressjs.com/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Zod Validation](https://zod.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
