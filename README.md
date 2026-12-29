# Kharcha Club

**Dosti Apni, Hisaab Apna.**
Split expenses with friends, see who needs to pay whom, and settle up with UPI. A full-stack Splitwise-style app built for the IIT Roorkee Tinkering Lab Winter Projects 2026.

## What it does

- **Accounts:** sign up with an email code (OTP), log in, change your name once a week.
- **Groups:** create groups, invite friends by email, edit or leave a group.
- **Expenses:** add expenses with Equal, Exact or Percentage splits. All money is stored as whole paise, so the shares always add up exactly. Edit, delete and search the history.
- **Live balances:** everyone sees who needs to pay whom. Updates arrive live (server-sent events).
- **Simplify debts:** a greedy algorithm reduces the number of payments needed to settle a group.
- **Settle up:** pay with a UPI app or QR code (amount already filled in). The receiver confirms the payment.
- **Insights:** category totals, month by month with dates, and a PDF report.
- **Bill splitter:** split a restaurant bill item by item with tax and tip as a percentage or a fixed amount, divided by what each person ordered or equally.
- **Export:** download a group's expenses as CSV.
- **Monthly email reminder:** once a month, an email lists who you need to pay and who needs to pay you. It can be turned off in Profile.
- **Mobile friendly** with light and dark themes.

## Tech stack

| Part | Tools |
| Frontend | React 18, Vite, React Router, plain CSS |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL (Neon), Prisma ORM |
| Auth | JWT access token, rotating refresh cookie, email OTP |
| Email | Nodemailer (Gmail SMTP) |
| Hosting | Vercel (frontend), Render (backend), Neon (database) |

## Security

Helmet headers, a CORS allow-list, rate limits on login and code routes, httpOnly refresh cookie, input validation on every route, group access checks (non-members get a 404), signed unsubscribe links, and no secrets in the repository.

## Run it on your computer

You need Node.js 20 or newer and a PostgreSQL database (a free Neon database works).

```bash
# Backend
cd server
npm install
cp .env.example .env        # then fill in the values (see the table below)
npx prisma migrate deploy
npm run dev

# Frontend 
cd client/client
npm install
cp .env.example .env        # set VITE_API_URL
npm run dev
```

Open http://localhost:5173.

On Windows PowerShell, use `copy .env.example .env` instead of `cp`.

## Environment variables

Real values are never committed. `server/.env.example` and `client/client/.env.example` list every name with placeholders.

| Where | Name | What it is |
| --- | --- | --- |
| server | `DATABASE_URL` | PostgreSQL connection string |
| server | `CLIENT_URL` | Address of the frontend|
| server | `SERVER_URL` | Public address of this backend (used in email links) |
| server | `CRON_SECRET` | Long random text that protects the reminder job |
| server | `NODE_ENV` | `production` when deployed |
| server | JWT secrets, SMTP settings | 
| client | `VITE_API_URL` | Address of the backend, without `/api` |

## Tests

```bash
cd server
npm test
```

## Project structure

```
client/client/   React app (pages, components, api, styles)
server/          Express API, Prisma schema and migrations, tests
```

## Author

Hemant Bansal (GitHub: hb7002), enrollment 25116043.
