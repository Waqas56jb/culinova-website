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
