# PSSMS — Parking Space Sales Management System

Full-stack MERN app for **SmartPark** (Rubavu, Rwanda) that digitizes the parking
sales manager's paper-based workflow: register cars, manage slots, log entries
& exits, automatically calculate hourly bills (500 Rwf/hour, <1h still 500 Rwf),
collect payments, and produce daily revenue reports.

## Scenario (from the exam brief)

SmartPark currently records slot details, car plate numbers, entry/exit times,
driver name & phone, then manually computes parking duration and the bill on
paper. This is slow, error-prone and makes real-time slot tracking impossible.

**What's needed:** a web-based application that lets the sales manager record
car entries/exits digitally, auto-compute fees, update slot availability in
real time, and generate bills + a daily payment report.

**Stack:** MongoDB · Express · React · Node (MERN) + Tailwind CSS + bcrypt.

## ERD

See `PSSMS_ERD.png` (also in `/mnt/documents/`).

Entities:
- **User**(_id PK, username, email, password (bcrypt))
- **ParkingSlot**(SlotNumber PK, SlotStatus)
- **Car**(PlateNumber PK, DriverName, PhoneNumber)
- **ParkingRecord**(_id PK, PlateNumber FK, SlotNumber FK, EntryTime, ExitTime, Duration)
- **Payment**(_id PK, RecordId FK, PlateNumber FK, AmountPaid, PaymentDate)

Relationships:
- Car (1) — (M) ParkingRecord
- ParkingSlot (1) — (M) ParkingRecord
- ParkingRecord (1) — (1) Payment
- Car (1) — (M) Payment

## Folder layout

```
backend-project/      Node + Express + Mongoose API
  config/             db connection
  models/             Mongoose schemas
  controllers/        business logic
  routes/             REST routers
  middleware/         auth + validation
  server.js           entry point
frontend-project/     React + Vite + Tailwind UI
  src/pages/          Login, Register, ForgotPassword, ResetPassword,
                      Dashboard, Cars, Slots, Records, Payments, Reports
  src/components/     Navbar, AuthShell, Page (table+header)
  src/api/            axios client + auth context
```

## Run locally

### 1. Backend
```bash
cd backend-project
cp .env.example .env        # set MONGO_URI etc.
npm install
npm run dev                 # http://localhost:5000
```

Make sure MongoDB is running locally (`mongodb://127.0.0.1:27017/PSSMS`).

### 2. Frontend
```bash
cd frontend-project
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

## Auth flow
1. User **registers** at `/register` (strong password enforced + bcrypt hashed).
2. Redirected to `/login`. Session cookie + JWT issued.
3. **Forgot password** at `/forgot-password` → email + `resetLink` returned (demo).
4. **Reset** at `/reset-password?token=...&email=...`.
5. Logged-in users land on `/` (Dashboard with quick-nav cards).

## Checklist mapping

| # | Requirement | Where |
|---|---|---|
| 1 | ERD with PK/FK & cardinalities | `PSSMS_ERD.png` |
| 2 | DB `PSSMS` with 4 tables | Mongoose models in `backend-project/models/` |
| 4 | React env (Vite + Tailwind) | `frontend-project/` |
| 5 | Node.js runtime | `backend-project/` |
| 6 | UI: Car / Slot / Record / Payment / Reports / Logout | `src/pages/`, `Navbar.jsx` |
| 6 | Responsive | Tailwind responsive classes throughout |
| 8 | backend-project / frontend-project naming | ✓ |
| 8 | Express CRUD to MongoDB | controllers + routes |
| 8 | Insert on all 4 forms | POST endpoints for cars, slots, records, payments |
| 8 | Update/Delete/Retrieve only on ParkingRecord | `record.routes.js` |
| 10 | Session-based login, strong + encrypted password | `express-session` + `bcryptjs` + strong-password regex |
| 11 | Axios integration | `src/api/client.js` |
| 12 | Bill (Plate, Entry, Exit, Duration, Amount, Date) at 500 Rwf/h | `GET /api/records/:id/bill` + Records page modal |
| 13 | Daily payment report | `GET /api/reports/daily` + Reports page |

## Color system (from your reference)
- **Ink** `#1a1a1a` — primary text / dark surfaces
- **Graphite** `#3a3633` — secondary text
- **Rust** `#b85c3a` — primary brand / CTAs
- **Ember** `#d97a4a` — hover state
- **Peach** `#f5d4b8` — surfaces / chips
- **Cream** `#fdf6ee` — backgrounds
