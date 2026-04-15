# Project Structure

Complete overview of project organization and purpose.

## Directory Layout

```
.
├── src/                          Source code
│   ├── config/
│   │   ├── database.ts          Prisma client
│   │   ├── env.ts               Environment config
│   │   └── swagger.ts           API documentation
│   ├── controllers/              HTTP handlers
│   │   └── user.controller.ts
│   ├── middleware/               Express middleware
│   │   ├── auth.ts              JWT authentication
│   │   ├── error.ts             Error handling
│   │   └── validate.ts          Input validation
│   ├── routes/                   API endpoints
│   │   └── user.routes.ts
│   ├── services/                 Business logic
│   │   └── user.service.ts
│   ├── types/                    TypeScript types
│   │   └── index.ts
│   ├── utils/                    Helper functions
│   │   └── helpers.ts
│   ├── zod-schema/               Validation schemas
│   │   ├── index.ts
│   │   └── user.schema.ts
│   └── main.ts                   Application entry
├── prisma/                       ORM configuration
│   └── schema.prisma             Database schema
├── dist/                         Compiled JS (generated)
├── node_modules/                 Dependencies
├── .env                          Environment (not in git)
├── .env.example                  Environment template
├── .gitignore                    Git ignore rules
├── package.json                  Dependencies
├── tsconfig.json                 TypeScript config
├── README.md                     Project overview
├── DEVELOPMENT.md                Development guide
├── STRUCTURE.md                  This file
├── API.md                        API documentation
└── DEPLOYMENT.md                 Deployment guide
```

## File Purposes

### src/config/

Centralized application configuration.

**database.ts**

- Prisma client singleton
- Used throughout app for database access

**env.ts**

- Environment variable loading
- Type-safe config object
- Defaults for development

**swagger.ts**

- OpenAPI specification
- Swagger UI setup
- Auto-generated from route comments

### src/controllers/

HTTP request/response handlers.

- Extract data from requests
- Delegate to services
- Handle responses
- Call error handler on failure

### src/middleware/

Express middleware functions.

**auth.ts**

- JWT token verification
- User extraction

**error.ts**

- Centralized error handling
- Converts errors to HTTP responses

**validate.ts**

- Zod schema validation
- 400 response on validation error

### src/routes/

API endpoint definitions.

- Define HTTP methods (GET, POST, etc.)
- Chain middleware
- Route to controllers

### src/services/

Business logic layer.

- Implement feature functionality
- Interact with database via Prisma
- Throw errors for controllers to handle
- Should not handle HTTP concerns

### src/types/

TypeScript type definitions.

- Shared interfaces
- API response types
- Generic types

### src/utils/

Reusable helper functions.

- Password hashing/verification
- Token generation
- Date formatting
- Other utilities

### src/zod-schema/

Request validation schemas.

- Define expected request structure
- Provide TypeScript types via `z.infer`
- Used in validation middleware

### prisma/

Database configuration and schema.

**schema.prisma**

- Model definitions
- Database provider
- Relations
- Indexes

## Data Flow

### Creating a Resource

1. Client sends POST request with JSON body
2. Middleware processes: cors, rate limit, json parsing
3. Route validates with Zod schema
4. Controller receives validated data
5. Service creates in database
6. Controller returns 201 with created resource
7. Client receives response

### Error Handling

1. Error thrown in service/controller
2. Controller catches and calls `next(error)`
3. Error middleware catches error
4. Converts to HTTP response with appropriate status
5. Returns to client

## Adding Features

### File Creation Order

1. `prisma/schema.prisma` - Add model
2. `src/zod-schema/feature.schema.ts` - Add validation
3. `src/services/feature.service.ts` - Add business logic
4. `src/controllers/feature.controller.ts` - Add handlers
5. `src/routes/feature.routes.ts` - Add endpoints
6. `src/main.ts` - Register routes

### Naming Conventions

- Files and directories: `kebab-case`
- Functions and variables: `camelCase`
- Types and classes: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`

## Module Imports

ES modules require explicit file extensions:

```typescript
// Correct
import { service } from './service.js';
import { config } from '../config/env.js';

// Incorrect
import { service } from './service';
import { config } from '../config/env';
```

## Environment Configuration

`.env` file must contain:

```
DATABASE_URL=
PORT=
NODE_ENV=
JWT_SECRET=
CORS_ORIGINS=
```

Never commit `.env` to git (only `.env.example`).

## Build Output

`dist/` directory contains compiled JavaScript:

```
dist/
├── src/
│   ├── main.js
│   ├── config/
│   ├── controllers/
│   └── ...
└── *.d.ts (type definitions)
```

Generated by `npm run build`.

## Scaling Guide

### Adding Features

- Create new model in schema
- Follow feature creation order
- Keep services focused

### Adding Endpoints

- Create new route file
- Register in main.ts
- Follow existing patterns

### Performance

- Add database indexes
- Implement caching
- Optimize queries in services

## Testing Locally

```bash
# Development with hot reload
npm run dev

# Build and test production
npm run build
npm start

# Open database UI
npm run prisma:studio

# View API docs
Visit http://localhost:3000/api/docs
```
