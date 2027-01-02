# A-CONNEXION Tech International

Company website with careers, enquiries and an admin panel.

## 🔗 Live website
**[https://aconnexion.org](https://aconnexion.org)**

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, libSQL (Turso in production, `jobs.db` locally), Nodemailer.

## Features
- Home, About, four service pages, Careers, Gallery, Contact, Proposal, policy pages
- IT and Non-IT jobs with search, job pages, WhatsApp share, CV upload
- Enquiry forms and chat box, saved to the database and emailed
- Admin: jobs, applications, CV download and delete, enquiries, gallery photos, website settings, CSV backup, test email

## Run locally
Needs Node.js 22.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it. Set `COOKIE_SECURE=false` for local use.
3. `npm run dev`, or `npm run build` then `npm start`

Admin: `/admin`, username `admin`.

## Environment variables
| Name | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Admin login. Long and unique |
| `COOKIE_SECURE` | `true` in production |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Database |
| `SMTP_USER`, `SMTP_PASS`, `SMTP_HOST`, `SMTP_PORT` | Mailbox used to send email |
| `MAIL_TO` | Optional recipients, comma separated |
| `RESEND_API_KEY`, `MAIL_FROM` | Alternative to SMTP |
| `NEXT_PUBLIC_SITE_URL` | `https://aconnexion.org` |
| `NEXT_PUBLIC_WHATSAPP` | Optional WhatsApp number |

Never commit real values.

## Deployment
Hosted on Hostinger (Node.js web app), connected to this repository. A push to `main` deploys. The build uses `next build --webpack`, because Turbopack does not run on the server. DNS is managed at GoDaddy; do not change the MX or TXT records, as company email depends on them.

After changing environment variables, redeploy.

## Maintenance
- Download a CSV backup from Admin regularly. CSV does not include CV files or photos, so also back up the Turso database.
- Keep dependencies updated and check `npm audit`.
- The database holds candidates’ personal data. Limit access and delete what is no longer needed.

## Known gaps
No two-step login or separate staff accounts. Policy pages are drafts awaiting legal review.
