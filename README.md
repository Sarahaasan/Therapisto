# Therapisto

Admin dashboard for the Therapisto platform.

- **Frontend**: React + Vite (repository root)
- **Backend**: Node.js + Express + MongoDB (in `therapisto-dashboard-backend/`)

## Requirements

- Node.js 18 or newer
- A MongoDB database: a local MongoDB server, or a free MongoDB Atlas cluster

## 1. Backend

```bash
cd therapisto-dashboard-backend
npm install
```

Create your environment file (it is not committed to the repository):

```bash
cp .env.example .env        # Windows: copy .env.example .env
```

Open `.env` and set:

- `MONGO_URI` — your own MongoDB connection string
- `JWT_SECRET` — any random string of 32 characters or more

Then create an admin account and load the sample data:

```bash
npm run create-admin -- admin@therapisto.com "YourPassword123" "Admin Name"
npm run seed
npm start
```

The API runs on `http://localhost:5000`.

## 2. Frontend

In a second terminal, from the repository root:

```bash
npm install
npm run dev
```

Open `http://localhost:5173/admin` and sign in with the admin account you created.

## Notes

- `.env` holds real credentials and is ignored by git. Never commit it.
- `npm run seed` loads sample doctors, including pending join requests, so the
  admin pages have data to show.
- Admin pages: dashboard, doctors list, join requests (`/admin/requests`), reports.
