# Deployment Guide

This guide covers deploying ZimGuide AI to various environments.

## Prerequisites

- Node.js 18+
- Git
- Docker (optional, but recommended)
- Access to PostgreSQL database
- Stripe, OpenAI, and Google Maps API credentials

## Environment Preparation

### Local Development

```bash
# Clone repository
git clone <repo>
cd zimguide-ai

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Configure database
createdb zimguide_ai

# Run migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Access at `http://localhost:3000`

## Cloud Deployment

### Option 1: Vercel (Recommended for Next.js)

**Advantages:** Zero-config, automatic deployments, edge functions

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Configure environment variables in Vercel dashboard
```

**Environment Variables in Vercel:**
1. Go to project Settings
2. Add all variables from `.env.example`
3. Connect to Git for automatic deployments

### Option 2: AWS (Using ECS + RDS)

**Infrastructure Setup:**
1. Create RDS PostgreSQL instance
2. Create ECS cluster
3. Create ECR repository
4. Configure CloudFront for CDN

**Deployment:**
```bash
# Build and push Docker image
docker build -t zimguide-ai:latest .
docker tag zimguide-ai:latest <aws-account>.dkr.ecr.<region>.amazonaws.com/zimguide-ai:latest
docker push <aws-account>.dkr.ecr.<region>.amazonaws.com/zimguide-ai:latest

# Update ECS service
aws ecs update-service --cluster zimguide --service zimguide-api --force-new-deployment
```

**Environment in AWS Secrets Manager:**
```json
{
  "DATABASE_URL": "postgresql://...",
  "STRIPE_SECRET_KEY": "sk_...",
  "OPENAI_API_KEY": "sk-...",
  "NEXTAUTH_SECRET": "...",
  "REDIS_URL": "redis://..."
}
```

### Option 3: Google Cloud Run

**Setup:**
```bash
# Build Docker image
docker build -t gcr.io/PROJECT_ID/zimguide-ai:latest .

# Push to Container Registry
docker push gcr.io/PROJECT_ID/zimguide-ai:latest

# Deploy to Cloud Run
gcloud run deploy zimguide-ai \
  --image gcr.io/PROJECT_ID/zimguide-ai:latest \
  --platform managed \
  --region us-central1 \
  --set-env-vars "$(cat .env.production)"
```

### Option 4: Heroku (Legacy, Deprecated)

Not recommended due to Heroku discontinuing free tier.

## Database Setup

### PostgreSQL Setup (AWS RDS)

```bash
# Create RDS instance
# Then connect and initialize:

psql postgresql://user:password@host:5432/zimguide_ai

# In psql:
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For full-text search
```

### Database Migrations

```bash
# Run migrations
npx prisma migrate deploy

# Verify schema
npx prisma db push --skip-generate

# Seed data (optional)
npm run seed
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
      
      - name: Deploy to Vercel
        uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Performance Optimization

### CDN Configuration

1. Enable Cloudflare or Cloudfront
2. Configure caching headers
3. Enable gzip compression
4. Set up image optimization

### Database Optimization

```sql
-- Create indexes for frequently queried fields
CREATE INDEX idx_user_email ON "User"(email);
CREATE INDEX idx_trip_user_id ON "Trip"("userId");
CREATE INDEX idx_expense_group_id ON "Expense"("groupId");
CREATE INDEX idx_vendor_location ON "VendorProfile" USING GIST(to_tsvector('english', "businessName"));
```

### Caching Strategy

```typescript
// Example: Cache API responses
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600'); // 1 hour
  next();
});
```

## Monitoring & Logging

### Sentry (Error Tracking)

```bash
npm install @sentry/nextjs
```

### Datadog (Monitoring)

```typescript
// In your API routes
import logger from '@/lib/logger';

logger.info('User login', { userId: user.id });
```

### Health Checks

All deployments should have `/api/health` endpoint:

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ status: 'ok' });
}
```

## Backup & Disaster Recovery

### Database Backups

```bash
# Manual backup
pg_dump postgresql://user:password@host/zimguide_ai > backup.sql

# Automated backups (in RDS)
- Enable automated backups
- Set retention to 30 days
- Enable multi-AZ deployment
```

### Restore from Backup

```bash
psql postgresql://user:password@host/zimguide_ai < backup.sql
```

## Security Checklist

- [ ] HTTPS enforced
- [ ] Environment variables secured
- [ ] Database encrypted at rest
- [ ] Regular security audits
- [ ] DDoS protection enabled
- [ ] Rate limiting configured
- [ ] Input validation on all endpoints
- [ ] CORS properly configured
- [ ] Secrets rotated regularly

## Scaling Strategy

### Horizontal Scaling
- Deploy multiple instances behind load balancer
- Use AWS ALB or reverse proxy

### Vertical Scaling
- Upgrade instance size
- Increase database resources

### Database Scaling
- Read replicas for queries
- Connection pooling (PgBouncer)
- Sharding for massive datasets

## Troubleshooting

### Common Issues

**Database connection errors:**
```bash
# Check connection string
psql postgresql://user:password@host:5432/db

# Verify Prisma connection
npx prisma db push
```

**Out of memory:**
- Check Node memory limits
- Optimize memory usage
- Use Redis for caching

**Performance degradation:**
- Check database query performance
- Analyze slow logs
- Implement caching

## Support

For deployment issues, contact: devops@zimguideai.com
