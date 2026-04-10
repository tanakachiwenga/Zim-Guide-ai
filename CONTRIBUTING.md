# Contributing to ZimGuide AI

We welcome contributions from developers, designers, and community members. This guide will help you get started.

## Code of Conduct

Be respectful, inclusive, and professional. We're building technology for Zimbabwe tourism.

## Getting Started

1. **Fork the repository**
```bash
git clone https://github.com/yourusername/zimguide-ai.git
cd zimguide-ai
```

2. **Create a feature branch**
```bash
git checkout -b feature/your-feature-name
```

3. **Install dependencies**
```bash
npm install
```

4. **Set up environment**
```bash
cp .env.example .env.local
# Fill in your development credentials
```

## Development Workflow

### Running Tests
```bash
npm run test
npm run test:watch
```

### Linting
```bash
npm run lint
npm run lint:fix
```

### Type Checking
```bash
npm run type-check
```

### Building
```bash
npm run build
```

## Code Style

### TypeScript
- Use strict type checking
- Avoid `any` types
- Export types from files

### React Components
- Functional components with hooks
- Props interfaces
- Memoization where appropriate

### Naming Conventions
- Files: kebab-case (e.g., `user-service.ts`)
- Components: PascalCase (e.g., `UserCard.tsx`)
- Variables/functions: camelCase (e.g., `getUserById`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- Interfaces: PascalCase with `I` prefix optional (e.g., `User`, `IUserService`)

### Formatting
- Use Prettier (auto-format)
- 2-space indentation
- 80-character line limit for readability

## Making Changes

### 1. Create Feature Branch
```bash
git checkout -b feature/awesome-feature
```

### 2. Make Changes
- Write clean, readable code
- Add comments for complex logic
- Follow existing patterns

### 3. Test Your Changes
```bash
npm run test
npm run lint
npm run type-check
```

### 4. Commit Changes
```bash
git add .
git commit -m "feat: add awesome feature

- Description of what changed
- Why this change was made
- Any side effects"
```

**Commit message format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style (formatting)
- `refactor:` - Refactoring
- `test:` - Adding tests
- `chore:` - Maintenance

### 5. Push to Fork
```bash
git push origin feature/awesome-feature
```

### 6. Create Pull Request
- Clear title and description
- Link related issues
- Explain the changes
- Include screenshots if UI changes

## Pull Request Guidelines

### Title Format
```
[Type] Brief description of changes
```

Example: `[feat] Add offline map caching for remote areas`

### Description Template
```markdown
## Description
Brief explanation of what changed and why.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## How Has This Been Tested?
Describe manual testing steps.

## Screenshots (if applicable)
Add before/after screenshots.

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tested locally
```

## Database Schema Changes

### Adding a Model
1. Update `prisma/schema.prisma`
2. Create migration: `npx prisma migrate dev --name add_model_name`
3. Test with sample data
4. Document in README

### Changing Existing Model
1. Update `prisma/schema.prisma`
2. Create migration
3. Run migration
4. Update related services/APIs

## API Development

### Creating New Endpoint
```typescript
// app/api/feature/route.ts
import { NextRequest } from 'next/server';
import { sendSuccess, sendError } from '@/lib/api-response';
import { ValidationError } from '@/lib/errors';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    if (!body.required_field) {
      throw new ValidationError('Required field missing');
    }
    
    // Process request
    const result = await someService.doSomething(body);
    
    logger.info('Feature executed', { userId: body.userId });
    
    return sendSuccess(result, 201);
  } catch (error) {
    logger.error('Feature error:', error);
    return sendError(error);
  }
}
```

### Request/Response Format
```typescript
interface FeatureInput {
  field: string;
  value: number;
}

interface FeatureOutput {
  id: string;
  success: boolean;
}
```

## Frontend Development

### Creating Components
```typescript
// components/FeatureComponent.tsx
import React from 'react';

interface FeatureComponentProps {
  title: string;
  onAction?: () => void;
  loading?: boolean;
}

export function FeatureComponent({
  title,
  onAction,
  loading = false
}: FeatureComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      {/* Component logic */}
    </div>
  );
}
```

### Using Custom Hooks
```typescript
// hooks/useFeature.ts
import { useState, useEffect } from 'react';

export function useFeature() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    // Fetch data
  }, []);
  
  return { data, loading };
}
```

## Testing

### Unit Tests
```typescript
// __tests__/utils.test.ts
import { functionToTest } from '@/lib/utils';

describe('functionToTest', () => {
  it('should do something', () => {
    expect(functionToTest(input)).toBe(expected);
  });
});
```

### Integration Tests
```typescript
// __tests__/api/auth.test.ts
import { POST as registerHandler } from '@/app/api/auth/register/route';

describe('Auth API', () => {
  it('should register user', async () => {
    const request = new Request(...);
    const response = await registerHandler(request);
    expect(response.status).toBe(201);
  });
});
```

## Documentation

### Code Comments
```typescript
// Use JSDoc for functions
/**
 * Calculate expense split among participants
 * @param totalAmount - Total expense amount
 * @param participants - User IDs participating
 * @returns Map of user ID to amount owed
 */
export function calculateExpenseSplit(
  totalAmount: number,
  participants: string[]
): Record<string, number> {
  // Implementation
}
```

### Update README
- Document new features
- Add API examples
- Include screenshots

## Performance Considerations

- Minimize database queries
- Use caching where appropriate
- Lazy load components
- Optimize images
- Monitor bundle size

## Security

- Validate all user inputs
- Use prepared statements (Prisma does this)
- Don't expose secrets in logs
- Sanitize user content
- Follow security best practices

## Accessibility

- Use semantic HTML
- Add ARIA labels
- Ensure keyboard navigation
- Test with screen readers
- Check color contrast

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [React Best Practices](https://react.dev)

## Getting Help

- Check existing issues and discussions
- Review code in similar files
- Ask in team Slack/Discord
- Create a discussion for questions

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Given proper credit in commits
- Invited to team discussions

## License

By contributing, you agree your code will be under the project license.

---

Thank you for contributing to ZimGuide AI! 🇿🇼
