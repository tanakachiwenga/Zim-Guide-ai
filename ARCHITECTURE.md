# ZimGuide AI - System Architecture

## Overview

ZimGuide AI is a full-stack, cloud-native tourism ecosystem platform built with modern web technologies. The system is designed to be scalable, secure, and maintainable.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                              │
├─────────────────────────────────────────────────────────────┤
│  Web Browser (React/Next.js)  |  Mobile App (React Native)  │
│  - Tourist Interface           │  - On-the-go Features      │
│  - Vendor Dashboard            │  - Push Notifications      │
│  - Admin Panel                 │  - Offline Functionality   │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│                  CDN LAYER (Cloudflare/CloudFront)          │
│              - Static Assets Caching                         │
│              - DDoS Protection                               │
│              - SSL/TLS Termination                           │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│                 API GATEWAY & LOAD BALANCER                 │
│              - Rate Limiting                                 │
│              - Request Routing                               │
│              - Authentication                                │
└──────────────────┬──────────────────────────────────────────┘
                   │
        ┌──────────┴──────────┬──────────────┬──────────────┐
        ▼                     ▼              ▼              ▼
┌──────────────┐   ┌──────────────────┐  ┌────────┐  ┌──────────┐
│   Next.js    │   │  API Routes      │  │ Static │  │ Real-time│
│  (SSR/SSG)   │   │  - /api/auth     │  │Assets  │  │ WebSocket│
│              │   │  - /api/payment  │  │        │  │          │
│              │   │  - /api/ai       │  │        │  │          │
│              │   │  - /api/groups   │  │        │  │          │
│              │   │  - /api/offline  │  │        │  │          │
└──────────────┘   └──────────────────┘  └────────┘  └──────────┘
                          │
        ┌─────────────────┼─────────────────┬──────────────┐
        ▼                 ▼                 ▼              ▼
┌──────────────┐  ┌──────────────────┐ ┌───────────┐ ┌──────────┐
│  Services    │  │  External APIs   │ │ Message   │ │  Cache   │
│  - Auth      │  │ - OpenAI (AI)    │ │ Queue     │ │ (Redis)  │
│  - Payment   │  │ - Stripe         │ │ - Bull    │ │          │
│  - AI        │  │ - Google Maps    │ │ - RabbitMQ
│  - Recommendation  │ - Supabase  │ │ - Socket.io
│  - Offline   │  │ - Twilio (SMS)   │ │          │ │          │
└──────────────┘  └──────────────────┘ └───────────┘ └──────────┘
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                 │
├──────────────────────────────────────────────────────────────┤
│┌─────────────────┐  ┌──────────────┐  ┌─────────────────────┐│
││  PostgreSQL     │  │  Redis       │  │  Supabase           ││
││  - Users        │  │  - Sessions  │  │  - File Storage     ││
││  - Transactions │  │  - Cache     │  │  - Auth (OAuth)     ││
││  - Trips        │  │  - Queues    │  │  - Realtime DB      ││
││  - Groups       │  │              │  │                     ││
││  - Payments     │  │              │  │                     ││
│└─────────────────┘  └──────────────┘  └─────────────────────┘│
└──────────────────────────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│                  INFRASTRUCTURE LAYER                         │
├──────────────────────────────────────────────────────────────┤
│  - Docker Containers                                          │
│  - Kubernetes Orchestration (optional)                        │
│  - Auto-scaling Groups                                        │
│  - Monitoring & Alerting (Datadog/New Relic)                 │
│  - Logging (Cloudwatch/Stack Driver)                         │
│  - Backup & Disaster Recovery                                │
└──────────────────────────────────────────────────────────────┘
```

## System Components

### 1. Frontend (Client Layer)

**Technology:** React + Next.js + TypeScript

**Responsibilities:**
- User interface rendering
- Form validation
- Client-side state management
- Offline functionality with Service Workers
- Real-time updates with WebSockets

**Pages:**
- Landing page (`/`)
- Authentication (`/auth/login`, `/auth/register`)
- Dashboard (`/dashboard`)
- Trip planning (`/dashboard/trips`)
- Wallet management (`/dashboard/wallet`)
- Group management (`/dashboard/groups`)
- AI guide (`/dashboard/ai-guide`)
- Recommendations (`/dashboard/recommendations`)

---

### 2. Backend API Layer

**Technology:** Next.js API Routes + Node.js + Express (optional)

**API Endpoints Structure:**

```
/api
├── auth/
│   ├── register
│   ├── login
│   └── logout
├── payment/
│   ├── wallet/
│   │   ├── create
│   │   ├── [id] (GET/UPDATE)
│   │   └── add-funds
│   ├── process
│   └── qr/
│       └── [code]
├── ai/
│   ├── cultural-insights
│   ├── translate
│   ├── itinerary
│   ├── etiquette
│   └── voice-response
├── recommendations/
│   ├── search
│   ├── trending
│   ├── community-favorites
│   ├── authentic
│   └── budget
├── groups/
│   ├── create
│   ├── add-expense
│   ├── [id]/
│   │   ├── settlement
│   │   └── purse-contribute
├── trips/
│   ├── create
│   ├── [id]
│   └── [id]/locations
├── offline/
│   ├── cache-maps
│   ├── cached-maps
│   ├── emergency-info
│   └── sync
├── vendors/
│   ├── register
│   ├── profile
│   └── transactions
└── admin/
    ├── analytics
    ├── users
    ├── vendors
    └── settings
```

---

### 3. Service Layer

**Core Services:**

#### AuthService
- User registration and login
- Session management
- Password hashing and verification
- Token generation

#### PaymentService
- Wallet operations
- Stripe integration
- Transaction tracking
- Currency conversion

#### AIService
- RAG-based cultural insights
- Translation (Shona/Ndebele)
- Itinerary generation
- Voice response generation

#### RecommendationService
- Vendor search and filtering
- Trending experiences
- Personalized recommendations
- Location-based discovery

#### OfflineMapService
- Map caching and downloading
- Offline navigation
- Emergency safety information
- Data synchronization

#### GroupExpenseService
- Group creation and management
- Expense splitting
- Settlement calculation
- Group purse operations

---

### 4. Database Layer (PostgreSQL)

**Key Tables:**

```sql
Users
├── Profiles
├── Sessions
├── AI Preferences
│
Wallets
├── Linked Cards
├── Transactions
│
Trips
├── Locations
├── AI Itineraries
├── Offline Syncs
│
Groups
├── Members
├── Expenses
│   └── Splits
└── Purses

Vendors
├── Profiles
├── Reviews
└── Recommendations
```

---

### 5. Cache Layer (Redis)

**Stored Data:**
- Session tokens
- API response cache
- Rate limiting counters
- Real-time presence data
- Job queues

---

### 6. External Integrations

| Service | Purpose | Integration |
|---------|---------|-------------|
| **OpenAI** | AI insights, translation | REST API |
| **Stripe** | Payment processing | REST API + Webhooks |
| **Google Maps** | Map services | JavaScript SDK |
| **Supabase** | File storage, auth | REST API |
| **Socket.io** | Real-time updates | WebSocket |
| **Twilio** | SMS notifications | REST API |

---

## Design Patterns

### 1. Service Layer Pattern
- Separation of concerns
- Reusable business logic
- Easy testing

### 2. Repository Pattern
- Data access abstraction via Prisma
- Consistent data operations
- Query optimization

### 3. Factory Pattern
- Service instantiation
- Configuration management

### 4. Observer Pattern
- Event-driven architecture
- Real-time updates via WebSockets

### 5. Strategy Pattern
- Multiple payment methods
- Multiple translation providers

---

## Data Flow

### 1. User Registration Flow

```
User Input (form)
    ↓
Client Validation
    ↓
POST /api/auth/register
    ↓
AuthService.register()
    ↓
Password Hashing (bcryptjs)
    ↓
Database Insert
    ↓
Session Creation
    ↓
Token Response
    ↓
Client Storage & Redirect
```

### 2. Payment Processing Flow

```
Wallet Top-up Request
    ↓
PaymentService.addFunds()
    ↓
Stripe Charge Creation
    ↓
Payment Processing
    ↓
Success Response
    ↓
Update Wallet Balance
    ↓
Log Transaction
    ↓
Client Notification
```

### 3. AI Insights Generation Flow

```
User Query (location)
    ↓
AIService.getCulturalInsights()
    ↓
OpenAI API Call (RAG)
    ↓
Response Processing
    ↓
Cache Storage (Redis)
    ↓
Return to Client
    ↓
Text-to-Speech (optional)
    ↓
Display/Play to User
```

---

## Security Architecture

### 1. Authentication & Authorization
- JWT tokens with expiration
- NextAuth.js for session management
- Role-based access control (RBAC)

### 2. Data Protection
- PostgreSQL encryption
- SSL/TLS for transit
- Password hashing (bcryptjs)
- Secrets management (environment variables)

### 3. API Security
- Rate limiting
- CORS configuration
- Input validation with Zod
- SQL injection prevention (Prisma)

### 4. Infrastructure Security
- VPC isolation
- Firewall rules
- DDoS protection
- Regular security audits

---

## Scalability Strategy

### Horizontal Scaling
- Load balancing
- Multiple server instances
- Container orchestration (Kubernetes)

### Vertical Scaling
- Increased instance resources
- Database optimization
- Caching strategies

### Database Scaling
- Connection pooling
- Read replicas
- Partitioning/sharding
- Query optimization

---

## Monitoring & Analytics

### Metrics to Track
- Request latency
- Error rates
- Database query times
- Cache hit rates
- User engagement

### Tools
- Application Performance Monitoring (APM)
- Error tracking (Sentry)
- Analytics (Segment, Mixpanel)
- Logging (CloudWatch, DataDog)

---

## Deployment Architecture

```
Git Repository
    ↓
CI/CD Pipeline (GitHub Actions)
    ↓
Build & Test
    ↓
Docker Image Build
    ↓
Push to Container Registry
    ↓
Deploy to Cloud (Vercel/AWS/GCP)
    ↓
Health Checks
    ↓
Auto-rollback if failed
    ↓
Production Environment
```

---

## Performance Optimization

### Frontend
- Code splitting
- Image optimization
- Lazy loading
- Service Workers for offline

### Backend
- Database indexing
- Query optimization
- API response caching
- Compression

### Network
- CDN for static assets
- HTTP/2 & HTTP/3
- Gzip compression
- Image optimization

---

## Technology Rationale

| Technology | Why Chosen |
|-----------|-----------|
| **Next.js** | Full-stack React framework, SSR/SSG, API routes |
| **PostgreSQL** | Robust, scalable, ACID compliance |
| **Prisma** | Type-safe ORM, migrations, powerful queries |
| **Stripe** | Industry-leading payment processing |
| **OpenAI** | Advanced AI capabilities for insights |
| **Redis** | High-performance caching and sessions |
| **Docker** | Containerization for consistency |
| **TypeScript** | Type safety, better DX |

---

## Future Enhancements

1. **Mobile App**: React Native for iOS/Android
2. **Machine Learning**: Recommendation engine v2
3. **Blockchain**: Transparent vendor verification
4. **IoT Integration**: Smart heritage site management
5. **Advanced Analytics**: Predictive tourism patterns
6. **Augmented Reality**: Site navigation and visualization

---

**Last Updated:** April 2026  
**Version:** 1.0.0  
**Architecture Status:** Production-Ready
