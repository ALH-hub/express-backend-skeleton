# Contributing Guide

Guidelines for contributing to this project.

## Getting Started

### Fork and Clone

```bash
git clone https://github.com/alh-hub/express-backend-skeleton.git
cd express-backend-skeleton

git remote add upstream https://github.com/originalrepo/express-backend-skeleton.git
```

### Set Up Development

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Development Workflow

### Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming:

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Refactoring
- `test/` - Tests

### Make Changes

Follow existing patterns:

1. Read similar existing code
2. Follow naming conventions
3. Use TypeScript for type safety
4. Add JSDoc comments

### Code Style

```typescript
// Use explicit file extensions
import { service } from './service.js';

// Use async/await
async function handler() {
  return await service.get();
}

// Add JSDoc comments
/**
 * Get user by ID
 * @param id User ID
 * @returns User or null
 */
export async function getUser(id: string) {
  return prisma.user.findUnique({ where: { id } });
}
```

### Commit Messages

Format:

```
type: short description

Longer explanation if needed
```

Types:

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style
- `refactor` - Refactoring
- `test` - Tests

Examples:

```
feat: add product service with CRUD operations
Implement complete product service layer with validation.
```

```
fix: resolve user email validation error
Update regex to handle edge cases properly.
```

## Pull Request Process

1. Push to your fork

```bash
git push origin feature/your-feature-name
```

2. Create Pull Request on GitHub

Include:

- Clear title describing changes
- Description of what changed and why
- Link to any related issues
- Testing instructions

3. Wait for review

Respond to feedback and make requested changes.

4. Merge

Once approved, maintainer will merge.

## Database Changes

### Adding Models

1. Edit `prisma/schema.prisma`

```prisma
model Product {
  id    String  @id @default(cuid())
  name  String
  createdAt DateTime @default(now())
}
```

2. Create migration

```bash
npm run prisma:migrate
```

3. Name migration descriptively

### Testing Changes

```bash
npm run prisma:studio
```

Verify data structure in GUI.

## Documentation

### Update README

If adding features, update README.md with examples.

### Code Comments

Add comments for complex logic:

```typescript
// Convert timestamp to ISO for API response
const formatted = new Date(created).toISOString();
```

### JSDoc Comments

Document all exported functions:

```typescript
/**
 * Calculate transaction total
 * @param userId User to calculate for
 * @param startDate Optional filter date
 * @returns Total transaction amount
 */
export async function getTotal(userId: string, startDate?: Date) {
  // Implementation
}
```

## Testing

Follow these patterns:

### Service Testing

Test business logic in isolation:

```typescript
describe('userService', () => {
  it('should create user', async () => {
    const user = await userService.createUser({
      email: 'test@example.com',
      name: 'Test',
    });
    expect(user).toBeDefined();
  });
});
```

### Integration Testing

Test full endpoint flow:

```typescript
it('POST /api/users creates user', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ email: 'test@example.com', name: 'Test' });

  expect(response.status).toBe(201);
  expect(response.body.success).toBe(true);
});
```

## Code Review Guidelines

### For Authors

- Keep PRs focused
- Write clear commit messages
- Respond promptly to feedback
- Make suggestions as new commits

### For Reviewers

- Review for correctness
- Check TypeScript types
- Verify error handling
- Approve when satisfied

## Project Structure

```
src/
├── config/              Configuration
├── controllers/         Handlers
├── middleware/          Middleware
├── routes/              Routes
├── services/            Business logic
├── types/               Types
├── utils/               Helpers
└── zod-schema/          Validation
```

## Quick Reference

### Add New Feature

```bash
1. Create model in prisma/schema.prisma
2. Run npm run prisma:migrate
3. Create src/zod-schema/feature.schema.ts
4. Create src/services/feature.service.ts
5. Create src/controllers/feature.controller.ts
6. Create src/routes/feature.routes.ts
7. Register routes in src/main.ts
```

### Run Tests

```bash
npm run build
npm run dev
curl http://localhost:3000/api/health
```

### Check Code Quality

```bash
npm run build      # TypeScript check
npm run lint       # Linting
```

## Common Issues

### Module not found

Add `.js` extension to imports:

```typescript
import { x } from './module.js'; // Correct
```

### Type errors

Run `npm run build` to see all issues.

### Database errors

Verify DATABASE_URL and PostgreSQL is running.

## Questions?

1. Read DEVELOPMENT.md
2. Check STRUCTURE.md
3. Review existing code for examples
4. Ask in GitHub discussions

## Checklist Before Submitting

- [ ] Code builds without errors
- [ ] TypeScript types are correct
- [ ] Functions documented with JSDoc
- [ ] Error handling implemented
- [ ] Input validation uses Zod
- [ ] No sensitive data in code
- [ ] Commit messages are clear
- [ ] README updated if needed

## Recognition

Contributors will be:

- Listed in commit history
- Thanked for participation
- Invited to discussions

Thank you for contributing!
