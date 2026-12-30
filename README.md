# A-CONNEXION Tech International website
Next.js, TypeScript, Tailwind CSS, SQLite via libSQL (Turso in production). Needs Node.js 22.13 or newer.

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` (long and unique). For local use set `COOKIE_SECURE=false`.
3. `npm run dev`, or `npm run build` then `npm start`

Admin: `/admin`, username `admin`.

## Deployment
Works on Vercel with a Turso database: set TURSO_DATABASE_URL, TURSO_AUTH_TOKEN and ADMIN_PASSWORD, COOKIE_SECURE=true.

## Known gaps before production
CV upload, MFA, user roles, password reset, gallery upload and content editing in admin, separate job detail pages, final legal policies.
