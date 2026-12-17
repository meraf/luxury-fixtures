# Luxury Fixtures

Public showroom site plus staff POS/admin. Next.js 16, React 19, Tailwind 4, Prisma 6, Neon Postgres, Cloudinary, recharts.

## Setup
1. Copy `.env.example` to `.env` and fill it in (also set the same variables on Vercel).
2. `npm install`
3. Deploys run `scripts/bootstrap.mjs` (migrations plus optional first admin from `BOOTSTRAP_ADMIN_*`). Remove those variables after the first deploy.
4. `npm run dev`

## Website content
Everything the public site shows is read from the database (`SiteSetting`, `ContentItem` and products marked `showOnWebsite`). Staff edit it at `/pos/website`: change any heading or text, switch sections, items and products on or off, reorder items. Pages refresh within a minute (or at once after a save). What can be edited is described in `src/lib/site-config.ts`.

## Languages
The site is available in English (default), Amharic and Afaan Oromoo, chosen from the selector at the top of every page and remembered on the visitor's device. Fixed interface text is in `src/lib/i18n.ts`. Editable content has three versions: use the "Editing language" switch on the Website screen, and the three description fields when editing a product. Anything without a translation falls back to English.

## Security model
- Passwords are bcrypt hashed. Existing plain-text passwords are upgraded automatically at the user's next login.
- Sessions are signed (HS256) httpOnly cookies. `/pos/*` is gated by `src/proxy.ts`; every admin API route re-checks the role.
- Roles: ADMIN (everything, user management), MANAGER (stock, warehouse, reports), CASHIER (selling, max 10% discount, no cost prices).
- Public `/api/catalog` returns selling prices only. Checkout takes prices and costs from the database and decrements stock with conditional updates inside one transaction, so stock cannot go negative.
- Login is rate limited in memory per server instance (best effort on serverless).

## Contact details
Edit them in the staff console under Website > General > Contact details.
