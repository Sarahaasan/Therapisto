# Therapisto: Admin Dashboard Backend

The API for the **admin dashboard** of [Therapisto](https://github.com/Sarahaasan/Therapisto), built with **Node.js + Express + MongoDB**.

It powers the dashboard pages that already exist in the frontend (`/admin/doctors` and `/admin/doctors/:id`):

- Admin login
- List all doctors (with filter by status)
- View one doctor's details
- Approve / reject a doctor's request
- Open a doctor's uploaded documents
- Counts for the reports page

---

## 1. Setup

You need **Node.js 18+** and a **MongoDB** database (local, or a free cluster on MongoDB Atlas).

```bash
npm install
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm run create-admin -- admin@therapisto.com "StrongPass123" "Admin"
npm run seed              # adds 8 sample doctors to test the dashboard
npm run dev               # starts on http://localhost:5000
```

Generate a JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Check it works: open http://localhost:5000/api/health

---

## 2. API

All responses are JSON: `{ "success": true, ... }` or `{ "success": false, "message": "..." }` (messages in Arabic, ready for `toast.error(...)`).

After login, send the header `Authorization: Bearer <token>` with every request.

| Method | Route | Notes |
|---|---|---|
| POST | `/api/admin/login` | JSON: `{ email, password }` → `{ token, user }` |
| GET | `/api/admin/me` | the logged-in admin |
| GET | `/api/admin/doctors` | optional `?status=pending` / `approved` / `rejected` |
| GET | `/api/admin/doctors/:id` | one doctor |
| PATCH | `/api/admin/doctors/:id/status` | JSON: `{ "status": "approved" }` or `"rejected"` |
| GET | `/api/admin/doctors/:id/documents/:key` | `key` = `id`, `syndicate` or `degree`; returns the file |
| GET | `/api/admin/stats` | `{ clients, doctors: { pending, approved, rejected } }` |

A doctor looks like this (same shape as the frontend's `src/data/doctors.js`):

```json
{
  "id": "665f1c...",
  "name": "أحمد محمود عبد العزيز",
  "email": "ahmed.mahmoud@example.com",
  "phone": "+20 100 123 4567",
  "license": "234567",
  "specialty": "طب نفسي – ماجستير",
  "status": "pending",
  "lastLogin": "2026-11-25T09:30:00.000Z",
  "documents": [
    { "key": "id", "title": "بطاقة الرقم القومي", "icon": "id", "url": "/api/admin/doctors/665f1c.../documents/id" }
  ]
}
```

---

## 3. Connecting the React dashboard

The frontend already has `axios`. Create `src/api.js`:

```js
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
```

**App.jsx**: replace `initialDoctors` with real data:

```js
const [doctors, setDoctors] = useState([]);

useEffect(() => {
  api.get("/admin/doctors").then(({ data }) => setDoctors(data.doctors));
}, []);

const setStatus = async (id, status) => {
  const { data } = await api.patch(`/admin/doctors/${id}/status`, { status });
  setDoctors((list) => list.map((d) => (d.id === id ? data.doctor : d)));
};
```

**Admin login**:

```js
const { data } = await api.post("/admin/login", { email, password });
localStorage.setItem("token", data.token);
navigate("/admin");
```

**Opening a document** (it needs the token, so open it as a blob):

```js
const { data } = await api.get(doc.url.replace("/api", ""), { responseType: "blob" });
window.open(URL.createObjectURL(data), "_blank");
```

Two small frontend changes:

1. **IDs are now strings** (MongoDB ids), so in `DoctorDetails.jsx` change
   `doctors.find((d) => d.id === Number(id))` → `doctors.find((d) => d.id === id)`.
2. **Avatar color** isn't stored in the database. Pick it in the frontend, e.g.
   `const color = colors[index % colors.length]`.

---

## 4. For whoever builds signup

The dashboard reads doctors from the `User` model in `src/models/User.js`. The signup backend should save doctors in **the same database with the same shape**:

- `role: "doctor"`
- `doctorProfile.license`, `doctorProfile.specialty`
- `doctorProfile.status`: starts as `"pending"`
- `doctorProfile.documents.id / .syndicate / .degree`: each `{ filename, originalName, mimetype, size }`, with the file saved in the `uploads/` folder
- Passwords hashed (the model already does this with bcrypt)

Use the same `JWT_SECRET` too, so one login token works everywhere.

---

## 5. Security notes

- Admins can't be created from the website, only with the `create-admin` script.
- Only an admin token can reach these routes.
- Doctors' documents are **not** public; only an admin can open them.
- Admin login is rate-limited against password guessing.
- Never commit `.env` (it's in `.gitignore`).

---

## Project structure

```
src/
  server.js                     starts the app
  app.js                        express setup
  config/db.js                  MongoDB connection
  config/paths.js               where documents are stored
  models/User.js                doctors and admins
  controllers/adminController.js  the dashboard logic
  routes/adminRoutes.js         URLs → logic
  middleware/                   auth check + errors
scripts/
  createAdmin.js                make an admin account
  seedDoctors.js                add 8 sample doctors
uploads/                        doctors' documents (private)
```
