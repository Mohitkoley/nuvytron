# Nuvytron

Marketing site for [nuvytron.com](https://nuvytron.com): services, case studies, blog, pricing, and two lead forms. Next.js serves both the pages and the API, and form submissions are stored in Neon Postgres.

## Run locally

Needs Node 22.9 or newer.

```bash
npm install
cp .env.example .env.local   # add your Neon connection string
npm run db:migrate           # creates the leads table
npm run dev
```

The site runs without `DATABASE_URL`. Forms then show an error with the email and WhatsApp contacts.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | Checks |
| `npm run db:migrate` | Applies `db/schema.sql` (safe to rerun) |

## Where things are

- `src/lib/site.ts`: company name, domain, and contact details
- `src/content/`: page copy, services, case studies, and blog posts
- `src/app/api/leads`: validates and stores contact and checklist submissions
- `src/app/api/health`: reports whether the database is reachable

Submissions land in the `leads` table:

```sql
select created_at, kind, name, email, phone, interest, website, message from leads order by created_at desc;
```

To update the checklist PDF, edit `src/content/checklist.ts`, open `/free-website-audit/checklist`, and print it to `public/downloads/website-audit-checklist.pdf` in light mode.

## Deployment

Netlify builds `main` using `netlify.toml`. Set `DATABASE_URL` in the Netlify site's environment variables.
