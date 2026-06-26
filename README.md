# E-Commerce Store

A production-ready full-stack e-commerce application built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Prisma, Zustand, React Hook Form, and Zod.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** Supabase PostgreSQL + Prisma ORM
- **Storage:** Supabase Storage
- **Auth:** NextAuth v5 (Credentials + Google OAuth)
- **State:** Zustand (cart, wishlist, filters, theme)
- **Forms:** React Hook Form + Zod validation

## Getting Started

**No Docker required.** The app uses Supabase for PostgreSQL and file storage in the cloud.

### 1. Clone and install

```bash
cd ecommerce-store
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Settings → Database** and copy the **URI** connection string
3. Paste it as `DATABASE_URL` in `.env` (replace the password placeholder)
4. Create **public** storage buckets: `products`, `avatars`, `categories`
5. Copy API keys from **Settings → API** into `.env`

### 3. Configure environment

```bash
cp .env.example .env
```

Fill in all required values in `.env`.

### 4. Set up database

```bash
npm run db:push
npm run db:seed
```

### 5. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Admin login:** `admin@store.com` / `admin123`

## Features

### Customer
- Homepage with hero, featured products, categories, new arrivals, best sellers
- Product catalog with search, filters, sorting, pagination
- Product details with image zoom, variants, reviews
- Shopping cart and wishlist (persisted locally)
- Checkout with coupon support and Cash on Delivery
- User account with profile, orders, settings
- Dark mode support

### Admin
- Dashboard with sales, orders, products, users stats
- Product CRUD with multi-image upload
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

## Deployment

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Deploy

### Supabase
- Database and storage are hosted on Supabase
- Run migrations: `npx prisma migrate deploy`

## Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
├── actions/       # Server actions
├── lib/           # Auth, Prisma, Supabase, utilities
├── hooks/         # Custom React hooks
├── store/         # Zustand stores
├── types/         # TypeScript types
├── schemas/       # Zod validation schemas
├── services/      # Business logic
└── utils/         # Helper functions
prisma/
├── schema.prisma  # Database schema
└── seed.ts        # Seed data
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run migrations |
| `npm run db:push` | Push schema to DB |
| `npm run db:seed` | Seed database |
| `npm run db:studio` | Open Prisma Studio |
