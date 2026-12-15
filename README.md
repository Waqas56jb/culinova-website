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

A standalone, bilingual (Arabic default, English) page that presents CULINOVA CARE, with a request form
that can carry a promotional campaign:

- Page: `client/care/index.html` + `client/src/care/` (built as a separate small bundle, no video or chatbot).
- Admin: `culinova.sa/care/admin` (asks for `CARE_ADMIN_KEY`): campaign editor, registrations, Excel export.
- Campaign: edit, replace or switch off the offer on the admin page, in both languages. No deploy needed.
  When it is off, the same form is shown as a general service request. Each registration stores its offer.
  Defaults and limits: `server/care/campaign.js`.
- Cities & districts: `client/src/care/data/cities.js`. To open a new city, add it there with `active: true`
  and add its English name to `CITIES` in `server/care/routes.js`.
- Campaign links: add UTM parameters, e.g. `culinova.sa/care?utm_source=instagram&utm_campaign=care_launch`.
  Force a language with `?lang=en` or `?lang=ar`.

API (in `server/`): `POST /api/care/register`, `GET /api/care/health`, `GET /api/care/campaign`,
`GET`/`POST /api/care/admin/campaign` (header `X-Admin-Key`),
`GET /api/care/registrations` and `GET /api/care/registrations.xlsx` (header `X-Admin-Key`).

Server environment variables (Vercel project of `server`):

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. **Required on Vercel** (e.g. add Neon from the Vercel Marketplace). The table is created automatically. |
| `CARE_ADMIN_KEY` | Secret for the admin page and Excel export. |
| `CARE_MAIL_TO` | Notification recipient (default `care@culinova.sa`). |
| `SMTP_*` | Same SMTP settings as the existing contact form. |
| `M365_TENANT_ID` / `M365_CLIENT_ID` / `M365_CLIENT_SECRET` | Send all mail through Microsoft 365 (Graph) instead of SMTP. The app's access is scoped to one mailbox (Exchange Application RBAC), so every message is sent from `M365_SENDER` (or the address in `MAIL_FROM`), i.e. `care@culinova.sa`. |
| `WHATSAPP_TOKEN` | WhatsApp Cloud API permanent System User token. |
| `WHATSAPP_PHONE_NUMBER_ID` | ID of the sending business number (WhatsApp Manager › API Setup). |
| `CARE_WHATSAPP_TO` | Team number(s) for the alert, e.g. `966511028280` (comma-separated). |
| `WHATSAPP_TEMPLATE` / `WHATSAPP_TEMPLATE_LANG` | Approved template (default `care_new_registration`, `en`). |

Every registration is saved first. Then the email and the WhatsApp alert are sent in parallel;
a failed notification never removes the saved record. The Excel export shows `Email sent` and
`WhatsApp sent` for each row. Check `GET /api/care/health`: `storage` must be `postgres` in
production and `whatsappConfigured` must be `true`.

### WhatsApp notification

Uses the official WhatsApp Business Platform (Meta Cloud API). Messages started by a business
must use an approved template. Create it in WhatsApp Manager › Message templates:

- Name: `care_new_registration` · Category: **Utility** · Language: English
- Body (8 variables, in this order):

```
New CULINOVA CARE registration
Business: {{1}}
Mobile: {{2}}
Email: {{3}}
Business type: {{4}}
Location: {{5}}
Campaign source: {{6}}
Received: {{7}}
Registration ID: {{8}}
```

Campaign source is `utm_source / utm_medium / utm_campaign`, else the referring site, else `Direct`.
The sending number must be registered on the WhatsApp Business Platform (it cannot be used in the
WhatsApp Business app at the same time), and should differ from the team number receiving alerts.
