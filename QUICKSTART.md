# ZimGuide AI - Quick Start Guide

## 🎉 Welcome!

You now have a complete, production-ready intelligent tourism ecosystem for Zimbabwe. This guide will get you up and running in 5 minutes.

## ⚡ 5-Minute Setup

### Step 1: Navigate to Project
```bash
cd "c:\Users\HP\OneDrive\Desktop\New folder (3)\zimguide-ai"
```

### Step 2: Install Dependencies
```bash
npm install
```
*This installs all 40+ required packages*

### Step 3: Setup Environment
```bash
copy .env.example .env.local
```

Edit `.env.local` and add these minimum credentials:
```env
# Required for local development
DATABASE_URL=postgresql://localhost:5432/zimguide_ai
NEXTAUTH_SECRET=dev-secret-key
NEXTAUTH_URL=http://localhost:3000

# Optional (for AI features)
OPENAI_API_KEY=your_key_here
GOOGLE_MAPS_API_KEY=your_key_here
STRIPE_SECRET_KEY=your_key_here
```

### Step 4: Setup Database
```bash
# Create PostgreSQL database
createdb zimguide_ai

# Run database migrations
npx prisma migrate dev

# (Optional) Seed sample data
npm run seed
```

### Step 5: Start Development Server
```bash
npm run dev
```

**Access:** `http://localhost:3000`

✅ You're done! The application is running.

---

## 🧪 Test It Out

### Test Credentials (if you ran seed script)
- **Tourist:** tourist@example.com / password123
- **Vendor:** vendor@example.com / password123

### Try These Features
1. **Home Page:** `http://localhost:3000`
2. **Register:** `http://localhost:3000/auth/register`
3. **Login:** `http://localhost:3000/auth/login`
4. **Dashboard:** `http://localhost:3000/dashboard` (after login)

---

## 📖 Essential Documentation

Read these in order:

1. **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - What's been built
2. **[README.md](./README.md)** - Full feature overview
3. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System design
4. **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deploy to cloud
5. **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Development guide

---

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run lint            # Check code quality
npm run type-check      # Check TypeScript
npm run test            # Run tests
npm run build           # Build for production
npm start               # Start production server

# Database
npx prisma studio      # Open Prisma database GUI
npx prisma migrate dev  # Create migration
npx prisma db push      # Apply changes to database

# Seeding
npm run seed            # Populate sample data
```

---

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Landing page |
| `app/api/auth/login/route.ts` | Login API |
| `services/ai.ts` | AI service |
| `services/payment.ts` | Payment logic |
| `prisma/schema.prisma` | Database schema |
| `.env.local` | Your secrets |

---

## 🐳 Using Docker (Alternative Setup)

```bash
# Start all services with Docker
docker-compose up

# In another terminal
npm install
npm run dev
```

Access at `http://localhost:3000`

---

## 🚀 Next: Deploy to Cloud

Ready to go live? Choose one:

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### AWS
Follow [DEPLOYMENT.md](./DEPLOYMENT.md#option-2-aws-using-ecs--rds)

### Google Cloud Run
Follow [DEPLOYMENT.md](./DEPLOYMENT.md#option-3-google-cloud-run)

---

## ✅ Features Ready to Use

✨ **AI Services**
- Cultural insights for locations
- Real-time translation (EN/Shona/Ndebele)
- AI itinerary generation
- Voice assistant responses

💳 **Payments**
- Digital wallet system
- Stripe payment integration
- QR code vendor payments
- Multi-currency support

👥 **Groups**
- Create travel groups
- Split expenses automatically
- Settlement tracking
- Group purse management

🗺️ **Offline**
- Download maps for offline use
- Emergency safety protocols
- Offline navigation
- Data synchronization

🎯 **Recommendations**
- Search local vendors
- Trending experiences
- Community favorites
- Authentic experiences

---

## 🔑 Environment Variables Quick Reference

```env
# Database (REQUIRED)
DATABASE_URL=postgresql://user:password@localhost:5432/zimguide_ai

# Auth (REQUIRED)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret

# AI (Optional but recommended)
OPENAI_API_KEY=sk-...                    # For AI features
GOOGLE_MAPS_API_KEY=...                  # For maps

# Payment (Optional for payment features)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Storage (Optional for file uploads)
SUPABASE_URL=https://....supabase.co
SUPABASE_ANON_KEY=...

# Redis (Optional for caching)
REDIS_URL=redis://localhost:6379

# Feature Flags
ENABLE_AI_VOICE=true
ENABLE_OFFLINE_MODE=true
ENABLE_GROUP_EXPENSES=true
ENABLE_VENDOR_PAYMENTS=true
```

---

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
npm install
npm run build
```

### Database connection failed
```bash
# Check PostgreSQL is running
psql postgres

# Create database
createdb zimguide_ai

# Run migrations
npx prisma migrate dev
```

### Port 3000 already in use
```bash
# Use different port
PORT=3001 npm run dev
```

### TypeScript errors
```bash
npx prisma generate
npm run type-check
```

---

## 📊 API Testing

Test API endpoints with curl or Postman:

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "userType": "TOURIST"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get cultural insights
curl -X POST http://localhost:3000/api/ai/cultural-insights \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Great Zimbabwe",
    "latitude": -20.2656,
    "longitude": 31.3275,
    "language": "en"
  }'
```

---

## 💡 Pro Tips

1. **Use Prisma Studio** to visualize your database:
   ```bash
   npx prisma studio
   ```

2. **Enable TypeScript strict mode** for better type safety

3. **Use environment-specific configs:**
   - `.env.local` - Your machine
   - `.env.production` - Production server

4. **Monitor performance:**
   ```bash
   npm run type-check  # Regular TypeScript checks
   npm run lint        # Code quality
   ```

5. **Test before pushing:**
   ```bash
   npm run test && npm run lint && npm run type-check
   ```

---

## 🎓 Learning Path

1. **Day 1:** Understand the system
   - Read README.md
   - Explore `app/page.tsx`
   - Check `services/` folder

2. **Day 2:** Database & CRUD
   - Review `prisma/schema.prisma`
   - Create a simple model
   - Create a simple API route

3. **Day 3:** Authentication
   - Review `services/auth.ts`
   - Create profile page
   - Implement protected routes

4. **Day 4:** Features
   - Add payment flow
   - Implement AI integration
   - Add recommendations

5. **Day 5:** Deployment
   - Follow DEPLOYMENT.md
   - Deploy to Vercel
   - Configure monitoring

---

## 👨‍💻 Development Workflow

```
Code Change
    ↓
npm run lint:fix              # Fix linting errors
    ↓
npm run type-check            # Check TypeScript
    ↓
npm run test                  # Run tests
    ↓
npm run dev                   # Test locally
    ↓
git commit -m "feat: ..."     # Commit
    ↓
git push origin feature/...   # Push
    ↓
Create Pull Request           # Get reviewed
```

---

## 🆘 Need Help?

1. **Setup Issues?** → Check README.md setup section
2. **API Questions?** → See API endpoints in README.md
3. **Architecture Questions?** → Read ARCHITECTURE.md
4. **Deployment Help?** → Follow DEPLOYMENT.md
5. **Contributing?** → Read CONTRIBUTING.md

---

## 🎯 Your First Task

**Build a simple trip creation feature:**

1. Create API endpoint: `POST /api/trips/create`
2. Add database model (already done)
3. Create React component
4. Test locally
5. Deploy

**Estimated Time:** 1-2 hours

---

## 📈 Production Checklist

Before deploying to production:

- [ ] All environment variables configured
- [ ] Database backups enabled
- [ ] HTTPS/SSL configured
- [ ] Error tracking (Sentry) set up
- [ ] Monitoring (Datadog/New Relic) enabled
- [ ] Rate limiting configured
- [ ] API keys secured in secrets manager
- [ ] Database indexed for performance
- [ ] CDN configured for static assets
- [ ] Health checks endpoint working

---

## 🎉 You're Ready!

You have a production-grade system. Now go build something amazing for Zimbabwe tourism!

**Questions?** Check the docs first - they're comprehensive.

**Ready to deploy?** Follow DEPLOYMENT.md

**Got ideas?** Read CONTRIBUTING.md and submit a PR!

---

**Happy coding!** 🚀

*Built to empower Zimbabwe tourism*
