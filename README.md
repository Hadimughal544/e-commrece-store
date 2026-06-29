# E-Commerce Store

A production-ready full-stack e-commerce application built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Neon PostgreSQL, Prisma, Cloudinary, NextAuth.js, Framer Motion, Zustand, React Hook Form, and Zod.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** Neon PostgreSQL + Prisma ORM
- **Storage:** Cloudinary
- **Auth:** NextAuth v5 (Credentials + Google OAuth)
- **Animations:** Framer Motion
- **State:** Zustand (cart, wishlist, filters, theme)
- **Forms:** React Hook Form + Zod validation

## Getting Started

### 1. Clone and install

```bash
cd ecommerce-store
npm install
```

### 2. Set up Neon

1. Create a project at [neon.com](https://neon.com)
2. Copy the **pooled** connection string → `DATABASE_URL`
3. Copy the **direct** connection string → `DIRECT_URL` (for migrations)

### 3. Set up Cloudinary

1. Create an account at [cloudinary.com](https://cloudinary.com)
2. Copy Cloud Name, API Key, and API Secret to `.env`

### 4. Configure environment

```bash
cp .env.example .env
```

Fill in all required values in `.env`.

Generate `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 5. Set up database

```bash
npm run db:migrate
npm run db:seed
```

### 6. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Admin login:** `admin@store.com` / `admin123` (or values from `ADMIN_EMAIL` / `ADMIN_PASSWORD`)

## Features

### Customer
- Homepage with hero, featured products, categories, new arrivals, best sellers
- Product catalog with search, filters, sorting, pagination
- Product details with image zoom, variants, reviews
- Shopping cart and wishlist (persisted locally)
- Checkout with coupon support and Cash on Delivery
- User account with profile, orders, settings
- Dark mode support
- Smooth page transitions and micro-interactions

### Admin
- Dashboard with sales, orders, products, users stats
- Product CRUD with multi-image upload (Cloudinary)
- Category CRUD with image upload
- Order management with status updates
- User role management
- Coupon management

### Auth
- Sign up / Sign in / Sign out
- Email verification
- Forgot / Reset password
- Google OAuth
- Protected routes with middleware
- Role-based access (Admin / Customer)

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Run `npx prisma migrate deploy` (or add as build step)
5. Deploy

### Neon

- Use the **pooled** connection string for `DATABASE_URL` in production
- Enable `?sslmode=require` in the connection string

### Cloudinary

- Images are uploaded to `store/products`, `store/avatars`, `store/categories` folders
- Next.js Image component uses optimized Cloudinary delivery URLs

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── motion/       # Framer Motion wrappers
│   ├── layout/       # Navbar, footer
│   ├── products/     # Product UI
│   └── ui/           # shadcn/ui primitives
├── actions/          # Server actions
├── lib/              # Auth, Prisma, Cloudinary, utilities
├── hooks/            # Custom React hooks
├── store/            # Zustand stores
├── types/            # TypeScript types
├── schemas/          # Zod validation schemas
├── services/         # Business logic
└── utils/            # Helper functions
prisma/
├── schema.prisma     # Database schema
├── migrations/       # Database migrations
└── seed.ts           # Seed data
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:test` | Test database connection |
