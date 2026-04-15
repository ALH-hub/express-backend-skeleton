# Express Backend Skeleton

Production-ready Express API skeleton with TypeScript, Prisma ORM, and Zod validation.

## Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Initialize database
npm run prisma:generate
npm run prisma:migrate

# Start development server
npm run dev
```

Server runs at `http://localhost:3000`

## Project Structure

```
src/
├── config/              Configuration files
├── controllers/         HTTP request handlers
├── middleware/          Express middleware
├── routes/              API route definitions
├── services/            Business logic
├── types/               TypeScript types
├── utils/               Helper functions
├── zod-schema/          Validation schemas
└── main.ts              Application entry point

prisma/
└── schema.prisma        Database schema
```

## Available Commands

| Command                   | Description             |
| ------------------------- | ----------------------- |
| `npm run dev`             | Start with hot reload   |
| `npm start`               | Start production server |
| `npm run build`           | Build TypeScript        |
| `npm run prisma:migrate`  | Create migrations       |
| `npm run prisma:generate` | Generate Prisma client  |
| `npm run prisma:studio`   | Open database UI        |
| `npm run lint`            | Run linter              |

## Creating Features

### 1. Define Database Model

Edit `prisma/schema.prisma`:

```prisma
model Product {
  id    String  @id @default(cuid())
  name  String
  price Decimal
  createdAt DateTime @default(now())
}
```

### 2. Create Migration

```bash
npm run prisma:migrate
```

### 3. Create Validation Schema

Create `src/zod-schema/product.schema.ts`:

```typescript
import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
});

export type CreateProductRequest = z.infer<typeof createProductSchema>;
```

### 4. Create Service

Create `src/services/product.service.ts`:

```typescript
import prisma from '../config/database.js';

export const productService = {
  async create(data: CreateProductRequest) {
    return prisma.product.create({ data });
  },
};
```

### 5. Create Controller

Create `src/controllers/product.controller.ts`:

```typescript
import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/product.service.js';

export const productController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.create(req.body);
      res.status(201).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  },
};
```

### 6. Create Routes

Create `src/routes/product.routes.ts`:

```typescript
import { Router } from 'express';
import { productController } from '../controllers/product.controller.js';
import { validate } from '../middleware/validate.js';
import { createProductSchema } from '../zod-schema/product.schema.js';

const router = Router();
router.post('/', validate(createProductSchema), productController.create);
export default router;
```

### 7. Register Routes

Edit `src/main.ts`:

```typescript
import productRoutes from './routes/product.routes.js';
app.use('/api/products', productRoutes);
```

## Architecture

Request flow through the application:

```
Middleware (security, validation, logging)
  ↓
Routes (HTTP endpoints)
  ↓
Controllers (request handling)
  ↓
Services (business logic)
  ↓
Database (Prisma ORM)
```

## Environment Variables

Required variables in `.env`:

- `DATABASE_URL`: PostgreSQL connection string
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: development or production
- `JWT_SECRET`: JWT signing key
- `CORS_ORIGINS`: Allowed origins

See `.env.example` for complete list.

## Security Features

- Helmet.js for HTTP headers
- CORS with origin validation
- Rate limiting (100 req/min)
- Input validation with Zod
- JWT authentication template
- Centralized error handling

## API Endpoints

### Health Check

```http
GET /api/health
```

### Users (Example)

```http
POST /api/users              Create user
GET /api/users               List users
GET /api/users/:id           Get user
PUT /api/users/:id           Update user
DELETE /api/users/:id        Delete user
```

## Documentation

- `DEVELOPMENT.md` - Detailed development guide
- `STRUCTURE.md` - Project structure explanation
- `API.md` - Complete API documentation
- `DEPLOYMENT.md` - Production deployment guide
- `CONTRIBUTING.md` - Contribution guidelines

## Getting Help

1. Review documentation files
2. Check existing code patterns
3. See `DEVELOPMENT.md` for detailed walkthroughs

## License

ISC
