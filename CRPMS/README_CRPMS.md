# CRPMS — Car Repair Payment Management System

Full-stack **MERN** app for **SmartPark** (Rubavu, Rwanda) that digitizes the Car Repair Manager's paper workflow: register cars and services, assign services to cars, record customer payments (Not Paid → Partially Paid → Fully Paid), generate a Service Bill, and produce a Daily Service Payment Report.

## Scenario
SmartPark's workshop records — on paper — car plate, type, model, manufacturing year, driver phone, the assigned mechanic, the service, its cost, the amount paid, and the payment status. That is slow, error-prone, and makes daily reporting impossible. **CRPMS** is a responsive web app that replaces the whole flow.

**Stack:** MongoDB · Express · React · Node + Tailwind CSS + bcryptjs + Axios.

## ERD
See `CRPMS_ERD.png`.

- **User**(_id PK, username, password [bcrypt])
- **Car**(PlateNumber PK, Type, Model, ManufacturingYear, DriverPhone, MechanicName)
- **Service**(ServiceCode PK, ServiceName, ServicePrice, ServiceDescription)
- **ServiceRecord**(_id PK, PlateNumber FK, ServiceCode FK, ServiceDate, AmountPaid, PaymentStatus)
- **Payment**(_id PK, RecordId FK, AmountPaid, PaymentDate, ReceivedBy)

Relationships:
- Car (1) — (M) ServiceRecord
- Service (1) — (M) ServiceRecord
- ServiceRecord (1) — (M) Payment   *(supports partial payments)*

## Folder layout
```
backend-project/      Node + Express + Mongoose API
  config/db.js        Mongo connection
  models/             Car, Service, ServiceRecord, Payment, User
  controllers/        auth, car, service, record, payment, report
  routes/             REST routers (one per controller)
  middleware/         auth (session guard) + validate (strong password)
  server.js           entry point
frontend-project/     React + Vite + Tailwind UI
  src/pages/          Login, Register, Dashboard, Cars, Services,
                      Records, Payments, Reports
  src/components/     Navbar, AuthShell, Page (header + table + chip)
  src/api/            axios client + AuthProvider context
```

## Run locally
### Backend
```bash
cd backend-project
cp .env.example .env
npm install
npm run dev          # http://localhost:5000
```
Requires MongoDB at `mongodb://127.0.0.1:27017/CRPMS`.

### Frontend
```bash
cd frontend-project
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```

## CRUD rules (per brief)
| Entity | Insert | Retrieve | Update | Delete |
|---|:-:|:-:|:-:|:-:|
| Car | yes | yes |  |  |
| Service | yes | yes |  |  |
| ServiceRecord | yes | yes | yes | yes |
| Payment | yes | yes |  |  |

## Auth flow
1. Register (`/register`) — strong-password regex + bcrypt(12) hash.
2. Login (`/login`) — express-session cookie (`httpOnly`).
3. `requireAuth` middleware guards every `/api/*` route except `/api/auth`.

## Reports
- **Service Bill** — `GET /api/records/:id/bill` returns `{ PlateNumber, ServiceName, ServiceDate, ServicePrice, AmountPaid, Balance, PaymentStatus, PaymentDate }`.
- **Daily Service Payment Report** — `GET /api/reports/daily?date=YYYY-MM-DD` returns rows of `{ PlateNumber, ServiceName, ServiceDate, AmountPaid, ReceivedBy, PaymentDate }` + total.

## Color system
- Midnight `#0b1f2a` · Teal `#0c3b4a` · Ocean `#11607a` · Amber `#e8a23a` · Sand `#f4ead6` · Bone `#f7f4ee` · Steel `#4a5b67`
