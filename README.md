# ThreadVerse AI — Fashion That Understands You

> A full-stack AI-powered fashion e-commerce platform built as a B.Tech Final Year Major Project.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18-gray?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green?logo=mongodb)](https://www.mongodb.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT-3.5-purple?logo=openai)](https://openai.com/)

---

## Project Overview

ThreadVerse AI is a premium AI-powered fashion e-commerce platform that combines fashion retail, artificial intelligence, user personalization, and analytics into a single cohesive application. The platform provides intelligent fashion recommendations, natural language product search, an AI shopping assistant chatbot, and a comprehensive admin analytics dashboard.

### Key Highlights

- **AI Fashion Stylist** — Get personalized outfit recommendations based on gender, age, occasion, and budget using OpenAI GPT
- **Smart Product Search** — Natural language search powered by AI (e.g., "black shirt under 1000", "outfit for college")
- **AI Shopping Chatbot** — Conversational AI assistant that answers product questions and provides fashion guidance
- **Personalized Recommendations** — AI-curated product suggestions based on user history and preferences
- **Full E-Commerce** — Complete shopping cart, checkout, order management, and coupon system
- **Admin Dashboard** — Revenue charts, order analytics, customer growth, and product management
- **Role-Based Access** — JWT authentication with user and admin roles

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Framer Motion |
| State Management | Zustand |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Authentication | JWT, Google OAuth |
| AI | OpenAI GPT-3.5 Turbo, Gemini API (fallback) |
| HTTP Client | Axios |

---

## Architecture

```
┌─────────────────────────────────────────┐
│            Next.js 15 Frontend           │
│  (TypeScript, Tailwind, Framer Motion)  │
│                                         │
│  Pages: Home, Shop, Product, Cart,      │
│  Checkout, Dashboard, Admin, AI Stylist,│
│  Chatbot, Login, Signup                 │
└────────────────┬────────────────────────┘
                 │ Axios (REST API)
                 ▼
┌─────────────────────────────────────────┐
│           Express.js Backend            │
│  (TypeScript, JWT Auth, Middleware)     │
│                                         │
│  Routes: Auth, Products, Orders,       │
│  Reviews, Wishlist, AI, Admin          │
└────────────────┬────────────────────────┘
                 │ Mongoose ODM
                 ▼
┌─────────────────────────────────────────┐
│             MongoDB Database            │
│                                         │
│  Collections: Users, Products,          │
│  Categories, Orders, Reviews,           │
│  Wishlist, ChatHistory,                 │
│  Recommendations, Coupons              │
└─────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│           AI Services Layer             │
│                                         │
│  OpenAI GPT-3.5 Turbo (Stylist,        │
│  Search, Chatbot)                       │
│  Fallback responses when API unavailable│
└─────────────────────────────────────────┘
```

---

## ER Diagram

```
┌──────────┐     ┌──────────────┐     ┌──────────┐
│   User   │     │   Product    │     │ Category │
├──────────┤     ├──────────────┤     ├──────────┤
│ _id (PK) │     │ _id (PK)     │     │ _id (PK) │
│ name     │     │ name         │     │ name     │
│ email    │     │ slug         │     │ slug     │
│ password │     │ description  │     │ parent   │
│ role     │     │ price        │     └──────────┘
│ googleId │     │ discountPrice│          │
│ addresses│     │ images[]     │◄─────────┘ (FK)
│prefernces│     │ category(FK) │
│viewHist[]│     │ brand        │
└─────┬────┘     │ sizes[]      │
      │          │ colors[]     │
      │          │ stock        │
      │          │ rating       │
      │          │ isFeatured   │
      │          │ isTrending   │
      │          │ gender       │
      │          └──────┬───────┘
      │                 │
      │    ┌────────────┼──────────────┐
      │    │            │              │
      ▼    ▼            ▼              ▼
┌──────────┐  ┌──────────────┐ ┌──────────┐
│  Order   │  │    Review    │ │ Wishlist │
├──────────┤  ├──────────────┤ ├──────────┤
│ _id (PK) │  │ _id (PK)     │ │ _id (PK) │
│ user(FK) │  │ user (FK)    │ │ user(FK) │
│ items[]  │  │ product (FK) │ │products[]│
│ address  │  │ rating       │ └──────────┘
│ total    │  │ comment      │
│ status   │  └──────────────┘
│ isPaid   │
└──────────┘

┌──────────────┐  ┌──────────────────┐
│  ChatHistory │  │ Recommendation   │
├──────────────┤  ├──────────────────┤
│ _id (PK)     │  │ _id (PK)         │
│ user (FK)    │  │ user (FK)        │
│ sessionId    │  │ products[]       │
│ messages[]   │  │ reason           │
│ isActive     │  │ type             │
└──────────────┘  └──────────────────┘

┌──────────┐
│  Coupon  │
├──────────┤
│ _id (PK) │
│ code     │
│ type     │
│ value    │
│ expiresAt│
└──────────┘
```

---

## Folder Structure

```
threadverse-ai/
├── client/                          # Next.js 15 Frontend
│   ├── public/images/               # Static images
│   ├── src/
│   │   ├── app/                     # App Router Pages
│   │   │   ├── layout.tsx           # Root layout
│   │   │   ├── page.tsx             # Home page
│   │   │   ├── (auth)/              # Auth route group
│   │   │   │   ├── login/page.tsx
│   │   │   │   └── signup/page.tsx
│   │   │   ├── (main)/              # Main route group
│   │   │   │   ├── product/
│   │   │   │   │   ├── page.tsx     # Product listing
│   │   │   │   │   └── [id]/page.tsx# Product detail
│   │   │   │   ├── cart/page.tsx
│   │   │   │   ├── checkout/page.tsx
│   │   │   │   ├── ai-stylist/page.tsx
│   │   │   │   └── chatbot/page.tsx
│   │   │   ├── dashboard/           # User dashboard
│   │   │   │   ├── page.tsx         # Profile
│   │   │   │   ├── orders/page.tsx
│   │   │   │   ├── wishlist/page.tsx
│   │   │   │   ├── recommendations/page.tsx
│   │   │   │   └── settings/page.tsx
│   │   │   └── admin/               # Admin dashboard
│   │   │       ├── page.tsx         # Overview
│   │   │       ├── products/page.tsx
│   │   │       ├── orders/page.tsx
│   │   │       ├── users/page.tsx
│   │   │       └── analytics/page.tsx
│   │   ├── components/
│   │   │   ├── layout/              # Navbar, Footer, Layouts
│   │   │   ├── home/                # Home page sections
│   │   │   └── ui/                  # Shared UI components
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── lib/                     # API client, utilities
│   │   ├── store/                   # Zustand stores
│   │   ├── types/                   # TypeScript interfaces
│   │   └── styles/
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── server/                          # Express.js Backend
│   ├── src/
│   │   ├── config/                  # DB config, env config
│   │   ├── controllers/             # Route controllers
│   │   │   ├── authController.ts
│   │   │   ├── productController.ts
│   │   │   ├── orderController.ts
│   │   │   ├── reviewController.ts
│   │   │   ├── wishlistController.ts
│   │   │   ├── aiController.ts
│   │   │   └── adminController.ts
│   │   ├── middleware/              # Auth, CORS, Error handling
│   │   ├── models/                  # Mongoose schemas
│   │   │   ├── User.ts
│   │   │   ├── Product.ts
│   │   │   ├── Category.ts
│   │   │   ├── Order.ts
│   │   │   ├── Review.ts
│   │   │   ├── Wishlist.ts
│   │   │   ├── ChatHistory.ts
│   │   │   ├── Recommendation.ts
│   │   │   └── Coupon.ts
│   │   ├── routes/                  # Express routes
│   │   ├── services/                # AI & business logic
│   │   │   ├── stylistService.ts
│   │   │   ├── searchService.ts
│   │   │   ├── chatbotService.ts
│   │   │   └── recommendationService.ts
│   │   ├── utils/                   # Seed script
│   │   └── server.ts               # Entry point
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/google` | Google OAuth login |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update profile |
| POST | `/api/auth/address` | Add address |
| PUT | `/api/auth/address/:id` | Update address |
| DELETE | `/api/auth/address/:id` | Delete address |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (filter, sort, paginate) |
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products/trending` | Get trending products |
| GET | `/api/products/categories` | List categories |
| GET | `/api/products/:id` | Get product detail |
| GET | `/api/products/:id/related` | Get related products |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get user orders |
| GET | `/api/orders/:id` | Get order detail |
| POST | `/api/orders/coupon` | Validate coupon |
| GET | `/api/orders/admin/all` | All orders (admin) |
| PUT | `/api/orders/admin/:id` | Update order status (admin) |

### AI Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/stylist` | Get fashion styling advice |
| POST | `/api/ai/search` | AI-powered product search |
| POST | `/api/ai/chat` | Chat with AI assistant |
| GET | `/api/ai/chat/sessions` | Get chat sessions |
| GET | `/api/ai/recommendations` | Get personalized recommendations |

### Admin Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/revenue` | Revenue chart data |
| GET | `/api/admin/orders-chart` | Orders by status |
| GET | `/api/admin/top-products` | Top selling products |
| GET | `/api/admin/customer-growth` | Customer growth data |

---

## Installation & Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/threadverse-ai.git
cd threadverse-ai
```

### 2. Backend Setup
```bash
cd server
npm install
```

Copy the environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/threadverse-ai
JWT_SECRET=your-secret-key
OPENAI_API_KEY=your-openai-api-key
GEMINI_API_KEY=your-gemini-api-key
CLIENT_URL=http://localhost:3000
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
```

Copy the environment file:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
```

Start the development server:
```bash
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Demo Accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@threadverse.ai | admin123 |
| User | john@example.com | user123 |

### Coupon Codes
| Code | Discount |
|------|----------|
| WELCOME10 | 10% off (max ₹500) |
| FLAT500 | ₹500 off (min ₹2000) |
| SUMMER20 | 20% off (max ₹1000) |

---

## Feature Mapping

| S.No. | Feature | Frontend | Backend | AI |
|-------|---------|----------|---------|-----|
| 1 | User Authentication | Login/Signup Pages | JWT Auth, Google OAuth | — |
| 2 | Product Catalog | Shop Page, Product Detail | CRUD API, Filtering | — |
| 3 | Shopping Cart | Cart Page | Client-side Zustand | — |
| 4 | Checkout & Orders | Checkout Page | Order API, Coupons | — |
| 5 | AI Fashion Stylist | AI Stylist Page | Stylist Service | OpenAI GPT |
| 6 | AI Product Search | Search Bar in Shop | Search Service | OpenAI GPT |
| 7 | AI Chatbot | Chatbot Page | Chatbot Service | OpenAI GPT |
| 8 | Recommendations | Recommendations Page | Rec. Service | History-based |
| 9 | User Dashboard | Profile, Orders, Wishlist | User APIs | — |
| 10 | Admin Dashboard | Overview, Products, Users | Admin APIs | — |
| 11 | Analytics | Charts Page | Aggregation APIs | — |
| 12 | Reviews & Ratings | Product Detail Page | Review API | — |

---

## Software Engineering Concepts Demonstrated

1. **MVC Architecture** — Separation of Models, Views (React), and Controllers
2. **RESTful API Design** — Proper HTTP methods, status codes, pagination
3. **Database Design** — Normalized MongoDB schemas with references
4. **Authentication & Authorization** — JWT tokens, role-based access control
5. **State Management** — Zustand for global state (auth, cart, wishlist)
6. **AI Integration** — OpenAI API for NLP, recommendation engine
7. **Responsive Design** — Mobile-first approach with Tailwind CSS
8. **Error Handling** — Global error middleware, fallback AI responses
9. **Modular Code** — Separated services, controllers, routes
10. **Environment Configuration** — .env files, config module

---

## Deployment

### Deploy Backend (Render / Railway / Heroku)
1. Push to GitHub
2. Connect repository to platform
3. Set environment variables
4. Deploy

### Deploy Frontend (Vercel)
1. Push to GitHub
2. Import project in Vercel
3. Set root directory to `client`
4. Set environment variables
5. Deploy

---

## License

This project is built for educational purposes as a B.Tech Final Year Major Project.

---

## Author

Developed as a B.Tech CSE Major Project — ThreadVerse AI
