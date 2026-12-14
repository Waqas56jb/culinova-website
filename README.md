# CULINOVA Website

Professional kitchen & laundry environments website.

## Structure

```
culinova-website/
├── client/          # React (Vite) frontend
├── server/          # Express + Nodemailer API
└── README.md
```

## Frontend (`client`)

```bash
cd client
npm install
npm run dev
```

Optional: point forms to a deployed API

```env
# client/.env
VITE_API_URL=https://culinova-website-server.vercel.app
```

By default the frontend already uses that API URL.

Deploy on Vercel with **Root Directory** = `client`.

## Backend (`server`)

```bash
cd server
npm install
cp .env.example .env   # then fill SMTP credentials
npm start
```

API:

- `GET /api/health`
- `POST /api/send-mail`

Deploy on Vercel with **Root Directory** = `server`, and set env vars from `server/.env.example`.

## Local full stack

1. Terminal A: `cd server && npm start` (port 8787)
2. Terminal B: `cd client && npm run dev` (Vite proxies `/api` → 8787)

## CULINOVA CARE landing page (`/care`)

A standalone, bilingual (Arabic default, English) booking page for free equipment inspections:

- Page: `client/care/index.html` + `client/src/care/` (built as a separate small bundle, no video or chatbot).
- Admin list & Excel export: `culinova.sa/care/admin` (asks for `CARE_ADMIN_KEY`).
- Cities & districts: `client/src/care/data/cities.js`. To open a new city, add it there with `active: true`
  and add its English name to `CITIES` in `server/care/routes.js`.
- Campaign links: add UTM parameters, e.g. `culinova.sa/care?utm_source=instagram&utm_campaign=care_launch`.
  Force a language with `?lang=en` or `?lang=ar`.

API (in `server/`): `POST /api/care/register`, `GET /api/care/health`,
`GET /api/care/registrations` and `GET /api/care/registrations.xlsx` (header `X-Admin-Key`).

Server environment variables (Vercel project of `server`):

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. **Required on Vercel** (e.g. add Neon from the Vercel Marketplace). The table is created automatically. |
| `CARE_ADMIN_KEY` | Secret for the admin page and Excel export. |
| `CARE_MAIL_TO` | Notification recipient (default `care@culinova.sa`). |
| `SMTP_*` | Same SMTP settings as the existing contact form. |

Every registration is saved first, then emailed. If one of the two fails, the other still records the lead.
Check `GET /api/care/health`: `storage` must be `postgres` in production.
