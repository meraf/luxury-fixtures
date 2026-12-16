# Luxury Fixtures

Public showroom site plus staff POS/admin. Next.js 16, React 19, Tailwind 4, Prisma 6, Neon Postgres, Cloudinary, recharts.

## Setup
1. Copy `.env.example` to `.env` and fill it in (also set the same variables on Vercel).
2. `npm install`
3. `npx prisma migrate deploy` (applies `20261216000000_pos_hardening`: low-stock threshold, discount, payment method, cost snapshot).
4. `npm run dev`

## Security model
- Passwords are bcrypt hashed. Existing plain-text passwords are upgraded automatically at the user's next login.
- Sessions are signed (HS256) httpOnly cookies. `/pos/*` is gated by `src/proxy.ts`; every admin API route re-checks the role.
- Roles: ADMIN (everything, user management), MANAGER (stock, warehouse, reports), CASHIER (selling, max 10% discount, no cost prices).
- Public `/api/catalog` returns selling prices only. Checkout takes prices and costs from the database and decrements stock with conditional updates inside one transaction, so stock cannot go negative.
- Login is rate limited in memory per server instance (best effort on serverless).

## Contact details
Edit `src/lib/site.ts`. The phone and email there were carried over from the previous code and look like placeholders. Replace them with the shop's real ones.
