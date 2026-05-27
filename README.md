# BUTAI — Bold Fashion DTC Store

A modern B2C e-commerce storefront built for direct-to-consumer fashion brands targeting European and American consumers.

**Live demo:** _deploy to Vercel and add your URL here_

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Animations | Framer Motion |
| State Management | Zustand (cart persistence) |
| Forms | React Hook Form + Zod |
| Database ORM | Prisma v7 (SQLite dev / PostgreSQL prod) |
| Auth | NextAuth.js v5 (beta) |

---

## Pages

```
/                       Homepage (hero, featured products, newsletter)
/products               Product list with filter, search, sort
/products/[slug]        Product detail with image gallery, variant selector
/cart                   Shopping cart with free-shipping progress bar
/checkout               3-step checkout (contact → shipping → payment)
/checkout/success       Order confirmation
/about                  Brand story, values, team
/contact                Contact form
/faq                    Accordion FAQ (4 categories)
/policies/shipping      Shipping policy
/policies/returns       Return & exchange policy
/policies/privacy       Privacy policy (GDPR-ready)
/policies/terms         Terms of service
/account/login          Sign in (mock auth)
/account/register       Create account
/account/orders         Order history
/account/orders/[id]    Order detail with status timeline
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install & run

```bash
git clone https://github.com/YOUR_USERNAME/butai.git
cd butai
npm install
cp .env.example .env        # fill in your values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment (Vercel)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial Butai storefront"
git remote add origin https://github.com/YOUR_USERNAME/butai.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework preset: **Next.js** (auto-detected)
4. Add environment variables (see below)
5. Click **Deploy**

### 3. Environment variables (Vercel dashboard)

| Variable | Value |
|----------|-------|
| `NEXTAUTH_URL` | `https://your-project.vercel.app` |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` to generate |
| `DATABASE_URL` | PostgreSQL connection string (e.g. [Neon](https://neon.tech)) |

> **Note:** The current build uses mock data and localStorage — it works without a database. Add `DATABASE_URL` when you're ready to connect real data.

---

## Project Structure

```
b2c-store/
├── app/                    # Next.js App Router pages
│   ├── account/            # Auth + order history
│   ├── checkout/           # Checkout flow + success
│   ├── policies/           # Legal pages
│   └── products/           # PLP + PDP
├── components/
│   ├── cart/               # CartDrawer
│   ├── content/            # PolicyLayout
│   ├── home/               # HeroBanner
│   ├── layout/             # Header, Footer, AnnouncementBar
│   └── product/            # ProductCard, ProductInfo, etc.
├── lib/
│   ├── constants.ts        # Brand config, shipping methods, nav links
│   ├── mock-data.ts        # Product & review seed data
│   └── utils.ts            # formatPrice, cn, etc.
├── prisma/
│   └── schema.prisma       # Database schema (User, Order, Product…)
├── store/
│   └── cart.ts             # Zustand cart store
└── types/
    └── index.ts            # Global TypeScript interfaces
```

---

## Roadmap

- [ ] Real payment processing (Stripe)
- [ ] PostgreSQL + Prisma migrations
- [ ] NextAuth email/OAuth login
- [ ] Admin dashboard
- [ ] Real product images (Cloudinary)
- [ ] Email receipts (Resend)
- [ ] Inventory management

---

## License

MIT
