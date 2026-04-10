# ZimGuide AI - Intelligent Tourism Ecosystem

> Transform Zimbabwe's tourism sector with AI-powered cultural insights, seamless payments, and authentic local connections.

## Overview

ZimGuide AI is an enterprise-grade, full-stack web application that bridges the gap between Zimbabwe's physical beauty and its digital economy. It combines high-fidelity AI with local fintech logic to create a unified platform for modern travelers and informal sector entrepreneurs.

### Core Features

#### 🤖 **Intelligent Historian (AI Guide & Cultural Hub)**
- AI Voice Assistant providing 24/7 personal tour guidance
- Retrieval Augmented Generation (RAG) for deep historical insights at UNESCO sites
- Real-time contextual translation for Shona and Ndebele
- Cultural etiquette guidance for authentic Ubuntu-centered engagement

#### 📱 **Zim-Ready Offline Mode**
- Sync-First architecture with predictive map caching
- Google Maps SDK integration for offline vector maps
- On-device AI processing for navigation and safety protocols
- Emergency safety information in connectivity dead zones

#### 💳 **Financial Bridge (Payment Wallet & Group Purse)**
- Secure digital wallet linking international Visa/Mastercard
- Foreign exchange friction reduction at local merchant rates
- Smart "Group Purse" for shared group travel expenses
- QR-based payment system for informal vendors and street-side artisans

#### 🎯 **Travel Recommendations Engine**
- AI-driven discovery of community-based tourism
- Trending experiences, highly-rated vendors, authentic experiences
- Budget-friendly options and hidden gems
- Direct market access for local creators

#### 👥 **Group Expense Splitting**
- Create and manage travel groups
- Real-time expense tracking with automatic settlement
- Multi-currency support
- Fair value distribution with comprehensive settlement summaries

#### 📊 **Sustainable Heritage Management**
- Real-time visitor behavior data collection
- Destination management insights
- Analytics dashboard for tourism operators
- Sustainable site management recommendations

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **State Management**: Zustand, React Query
- **Form Handling**: React Hook Form + Zod validation
- **Maps**: Google Map React
- **UI Components**: Custom component library

### Backend
- **Runtime**: Node.js
- **Framework**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payment Processing**: Stripe API
- **AI Services**: OpenAI API (GPT-4, Embeddings)
- **Real-time**: Socket.io
- **Caching**: Redis
- **File Storage**: Supabase

### DevOps & Infrastructure
- **Containerization**: Docker
- **Deployment**: Vercel / AWS / GCP
- **Database Hosting**: Railway / Neon / AWS RDS
- **Monitoring**: Pino logging
- **Testing**: Jest + React Testing Library

## Project Structure

```
zimguide-ai/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── payment/         # Payment service endpoints
│   │   ├── ai/              # AI service endpoints
│   │   ├── recommendations/ # Recommendation engine
│   │   ├── groups/          # Group management
│   │   └── offline/         # Offline map services
│   ├── auth/                # Auth pages
│   ├── dashboard/           # User dashboard
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Landing page
├── components/              # React components
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Card.tsx
├── services/                # Business logic
│   ├── auth.ts
│   ├── payment.ts
│   ├── ai.ts
│   ├── recommendation.ts
│   ├── offline-map.ts
│   └── group-expense.ts
├── lib/                     # Utilities
│   ├── db.ts               # Prisma client
│   ├── logger.ts           # Logging
│   ├── errors.ts           # Error classes
│   ├── api-response.ts     # Response formatting
│   └── utils.ts            # Helper functions
├── prisma/
│   └── schema.prisma       # Database schema
├── styles/
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── scripts/                # Utility scripts
```

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Stripe account
- OpenAI API key
- Google Maps API key

### Quick Start

1. **Clone Repository**
```bash
git clone <repository-url>
cd zimguide-ai
```

2. **Install Dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/zimguide_ai

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Payment Processing
STRIPE_PUBLIC_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx

# AI Services
OPENAI_API_KEY=sk-xxx
GOOGLE_MAPS_API_KEY=xxx

# File Storage
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=xxx
```

4. **Setup Database**
```bash
# Create database
createdb zimguide_ai

# Run migrations
npx prisma migrate dev

# Generate Prisma client
npx prisma generate
```

5. **Run Development Server**
```bash
npm run dev
```

Access the application at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Payment
- `POST /api/payment/wallet/create` - Create wallet
- `POST /api/payment/wallet/add-funds` - Add funds to wallet
- `POST /api/payment/wallet/[id]` - Get wallet details
- `POST /api/payment/process` - Process payment

### AI Services
- `POST /api/ai/cultural-insights` - Get cultural insights for location
- `POST /api/ai/translate` - Translate with cultural context
- `POST /api/ai/itinerary` - Generate AI itinerary
- `POST /api/ai/etiquette` - Get cultural etiquette guidance
- `POST /api/ai/voice-response` - Generate voice assistant response

### Recommendations
- `GET /api/recommendations/search?q=query&lat=x&lon=y` - Search vendors
- `GET /api/recommendations/trending` - Get trending experiences
- `GET /api/recommendations/community-favorites` - Community favorites
- `GET /api/recommendations/authentic` - Authentic experiences
- `GET /api/recommendations/budget` - Budget-friendly options

### Groups
- `POST /api/groups/create` - Create travel group
- `POST /api/groups/add-expense` - Add expense to group
- `GET /api/groups/[id]/settlement` - Get settlement summary
- `POST /api/groups/[id]/purse-contribute` - Contribute to group purse

### Offline Maps
- `POST /api/offline/cache-maps` - Cache maps for offline use
- `GET /api/offline/cached-maps` - Get cached maps
- `GET /api/offline/emergency-info?lat=x&lon=y` - Emergency safety info
- `POST /api/offline/sync` - Sync offline data

## Database Schema

### Core Models
- **User**: Tourist, vendor, local guide, admin
- **Session**: Authentication sessions
- **Wallet**: Digital wallet with balance tracking
- **LinkedCard**: Linked payment cards (Stripe integration)
- **Transaction**: Wallet transactions and payments
- **VendorProfile**: Vendor business information
- **QRPayment**: QR code-based vendor payments

### Travel Features
- **Trip**: User trips and itineraries
- **Location**: Locations within trips
- **SavedLocation**: User's saved favorite locations
- **AIItinerary**: AI-generated trip itineraries
- **OfflineMapSync**: Cached offline maps

### Financial Features
- **Group**: Travel groups
- **GroupMember**: Group membership
- **GroupPurse**: Shared group expense pot
- **Expense**: Group or trip expenses
- **ExpenseSplit**: Individual expense splits

### AI & Recommendations
- **AIPreferences**: User AI preferences
- **Recommendation**: Vendor recommendations
- **Review**: User reviews of vendors
- **Analytics**: Usage analytics data

## Development Guide

### Running Tests
```bash
npm run test
npm run test:watch
```

### Linting & Type Checking
```bash
npm run lint
npm run type-check
```

### Building for Production
```bash
npm run build
npm start
```

### Database Operations
```bash
# View database in Prisma Studio
npx prisma studio

# Create a migration
npx prisma migrate dev --name migration_name

# Reset database (development only)
npx prisma migrate reset
```

## Deployment

### Vercel Deployment (Recommended)
```bash
npm install -g vercel
vercel
```

Configure environment variables in Vercel dashboard.

### Docker Deployment
```bash
# Build image
docker build -t zimguide-ai .

# Run container
docker run -p 3000:3000 --env-file .env.local zimguide-ai
```

### AWS/GCP Deployment
Use Prisma's deployment guides for your chosen cloud provider.

## Performance Optimization

- **Map Caching**: Predictive caching in offline mode
- **API Response Caching**: Redis for frequently accessed data
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Database Indexing**: Strategic indexing on frequently queried fields

## Security Best Practices

- ✅ HTTPS only in production
- ✅ Environment variables for secrets
- ✅ Password hashing with bcryptjs
- ✅ SQL injection prevention via Prisma
- ✅ CORS configuration
- ✅ Rate limiting on API endpoints
- ✅ Input validation with Zod
- ✅ Secure session management

## Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Voice assistant improvements
- [ ] Advanced analytics dashboard
- [ ] Integration with Zimbabwe Tourism Authority
- [ ] Multi-language support expansion
- [ ] Augmented Reality site navigation
- [ ] Social features (travel companions, reviews)
- [ ] Marketplace for local goods
- [ ] Sustainability tracking dashboard

## Troubleshooting

### Database Connection Issues
```bash
# Check DATABASE_URL format
# Ensure PostgreSQL is running
# Verify credentials in .env.local

# Force resync
npx prisma db push --skip-generate
```

### Payment Integration Issues
- Verify Stripe API keys are correct
- Check webhook configuration in Stripe dashboard
- Ensure payment intents are created before charges

### AI Service Issues
- Verify OpenAI API key is activated
- Check rate limits and quota
- Ensure appropriate API access permissions

## License

This project is proprietary. All rights reserved.

## Support

For support, contact: support@zimguideai.com

---

**Built with ❤️ for Zimbabwe Tourism**  
*Empowering travelers and local creators through intelligent technology.*
