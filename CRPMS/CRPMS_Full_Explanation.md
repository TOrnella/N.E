# CRPMS — Full Project Explanation
**Car Repair Payment Management System — SmartPark, Rubavu (Rwanda)**

---

## 1. Scenario

SmartPark operates a car repair workshop in Rubavu. The **Car Repair Manager** records, on paper, every car that enters the workshop (plate, type, model, manufacturing year, driver phone, the mechanic in charge), every service performed (engine repair, transmission repair, oil change, chain replacement, disc replacement, …) with its price, and every payment a customer makes against that service. From those notes, the manager must produce a **Service Bill** for each customer and a **Daily Service Payment Report** at the end of the day.

That manual process is slow, error-prone, hard to audit, and impossible to query. **CRPMS** replaces it with a full-stack web application that:

- Stores cars, services, service records and payments in a single database.
- Automatically computes each record's **PaymentStatus** (`Not Paid` → `Partially Paid` → `Fully Paid`) from the actual money received.
- Refuses overpayments at the API layer.
- Generates a printable **Service Bill** and a **Daily Service Payment Report**.
- Is protected by **session-based login** with **bcrypt-encrypted passwords**.

---

## 2. Stack & why

| Layer | Tech | Why |
|---|---|---|
| Database | **MongoDB** + Mongoose | Document shape fits records; Mongoose still enforces required fields, uniqueness and enums. |
| Backend | **Node.js + Express** | Lightweight REST API, easy session handling. |
| Auth | **bcryptjs** + **express-session** | Brief requires strong + encrypted password and session login. |
| HTTP client | **Axios** | Single instance with `withCredentials: true` to carry the session cookie. |
| Frontend | **React (Vite)** + **Tailwind CSS** | Fast dev server, utility-first responsive UI. |

Folder naming follows the brief: **`backend-project/`** and **`frontend-project/`**.

---

## 3. ERD (visual: `CRPMS_ERD.png`)

Entities:
- **User**(_id PK, username UQ, password [bcrypt])
- **Car**(PlateNumber PK, Type, Model, ManufacturingYear, DriverPhone, MechanicName)
- **Service**(ServiceCode PK, ServiceName, ServicePrice, ServiceDescription)
- **ServiceRecord**(_id PK, PlateNumber FK→Car, ServiceCode FK→Service, ServiceDate, AmountPaid, PaymentStatus)
- **Payment**(_id PK, RecordId FK→ServiceRecord, AmountPaid, PaymentDate, ReceivedBy)

Cardinalities:
- Car (1) — (M) ServiceRecord
- Service (1) — (M) ServiceRecord
- ServiceRecord (1) — (M) Payment *(supports partial payments)*

**Why split Service from ServiceRecord?** Storing the price on each record would corrupt history when prices change. Service owns the catalogue; ServiceRecord just references it.

**Why a separate Payment entity?** A customer can pay in pieces. Each tranche is a row, so the Daily Report can sum exactly what was received on any given day.

---

## 4. Folder layout

```
backend-project/
  config/db.js              Mongo connection
  models/                   Mongoose schemas
    User.js, Car.js, Service.js, ServiceRecord.js, Payment.js
  controllers/              Business logic
    auth, car, service, record, payment, report
  routes/                   One router per controller
  middleware/
    auth.js                 Session guard (requireAuth)
    validate.js             Strong-password regex
  server.js                 Express entry point
  .env.example, package.json

frontend-project/
  src/
    api/
      client.js             Axios instance (withCredentials)
      auth.jsx              AuthProvider context
    components/
      Navbar.jsx, AuthShell.jsx, Page.jsx (header + DataTable + StatusChip)
    pages/
      Login, Register, Dashboard,
      Cars, Services, Records, Payments, Reports
    App.jsx, main.jsx, index.css
  index.html, tailwind.config.js, postcss.config.js, vite.config.js
```

---

## 5. CRUD scope (per brief)

| Entity | Insert | Retrieve | Update | Delete |
|---|:-:|:-:|:-:|:-:|
| Car | ✅ | ✅ |  |  |
| Service | ✅ | ✅ |  |  |
| ServiceRecord | ✅ | ✅ | ✅ | ✅ |
| Payment | ✅ | ✅ |  |  |

No Update/Delete on Car / Service / Payment — that preserves an honest audit trail.

---

## 6. Core logic (the smart bits)

### 6.1 `recomputeStatus(price, paid)`
Single helper in `record.controller.js` and `payment.controller.js`:
```
paid <= 0          → "Not Paid"
paid >= price      → "Fully Paid"
otherwise          → "Partially Paid"
```
`PaymentStatus` is **never** typed by a human. It is derived. This guarantees the field cannot disagree with the money.

### 6.2 Overpayment protection
`POST /api/payments` reads the linked record and service, sums the existing `AmountPaid` with the incoming amount, and **rejects** anything above `ServicePrice` with a 400 + the exact outstanding balance.

### 6.3 Status sync on price edit
When a record's `ServiceCode` is changed (Update on ServiceRecord), the controller refetches the new service price and **recomputes the status** so partial/fully states stay correct.

### 6.4 Password security
- `models/User.js` `pre('save')` hook: `bcrypt.hash(password, 12)`.
- `middleware/validate.js`: strong-password regex — min 8 chars, upper, lower, digit, symbol. Enforced at `/api/auth/register` **before** the document is created.
- `User.compare(plain)` instance method wraps `bcrypt.compare`.

### 6.5 Session auth
- `express-session` with `httpOnly` cookie, 8h TTL.
- `middleware/auth.js` `requireAuth` checks `req.session.userId` and is `app.use`'d on every `/api/*` router except `/api/auth`.

### 6.6 CORS + cookies
`server.js` configures `cors({ origin: CLIENT_URL, credentials: true })` and the Axios client sets `withCredentials: true`. Both halves are required for the session cookie to round-trip between `:5173` and `:5000`.

---

## 7. API surface

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account (strong-pwd + bcrypt) |
| POST | `/api/auth/login` | Open session |
| POST | `/api/auth/logout` | Destroy session |
| GET  | `/api/auth/me` | Current user |
| POST/GET | `/api/cars` | Insert / list cars |
| POST/GET | `/api/services` | Insert / list services |
| POST/GET/PUT/DELETE | `/api/records[/:id]` | Full CRUD on service records |
| GET | `/api/records/:id/bill` | Service Bill payload |
| POST/GET | `/api/payments` | Record / list payments |
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Daily Service Payment Report |

---

## 8. Reports

### 8.1 Service Bill — `GET /api/records/:id/bill`
Joins ServiceRecord + Service + last Payment and returns:
`{ PlateNumber, ServiceName, ServiceDate, ServicePrice, AmountPaid, Balance, PaymentStatus, PaymentDate }`.
The Records page opens it in a printable modal.

### 8.2 Daily Service Payment Report — `GET /api/reports/daily?date=...`
Lists every Payment whose `PaymentDate` falls in the chosen day, joined with its record's Service:
`{ PlateNumber, ServiceName, ServiceDate, AmountPaid, ReceivedBy, PaymentDate }` + a grand total. Printable from the Reports page.

---

## 9. Frontend

- **Routing**: `react-router-dom`. `/login`, `/register` are public; everything else is wrapped by an auth guard that reads `AuthProvider`.
- **Design system** (small on purpose, so every page feels the same):
  - `AuthShell` — centered card for Login / Register.
  - `Navbar` — top bar with active-route highlight + logout.
  - `Page` exports `PageHeader`, `DataTable`, `StatusChip`.
- **Palette** — Midnight `#0b1f2a` · Teal `#0c3b4a` · Ocean `#11607a` · Amber `#e8a23a` · Sand `#f4ead6` · Bone `#f7f4ee` · Steel `#4a5b67`.
- **Pages**:
  - **Dashboard** — counters (cars / services / records / paid today) + recent records.
  - **Cars** — Insert form + list, plate auto-uppercased.
  - **Services** — Insert form + list, code auto-uppercased.
  - **Records** — Insert + table + Edit + Delete + **Bill** modal.
  - **Payments** — Insert (pick record) + list, server rejects overpayments.
  - **Reports** — date picker → daily report with grand total + print button.

---

## 10. End-to-end story of one car

1. Manager logs in → `POST /api/auth/login` → bcrypt verifies, session opens.
2. Registers `RAB123A` on **Cars**.
3. Defines `SVC01 — Engine Repair, 60 000 Rwf` on **Services**.
4. On **ServiceRecord → New**, picks plate + service → record created with `AmountPaid=0`, `PaymentStatus="Not Paid"`.
5. Customer pays 25 000 Rwf → status flips to **Partially Paid**.
6. Customer pays the remaining 35 000 Rwf → status becomes **Fully Paid**.
7. **Bill** modal shows Plate, Service, Date, Price, Paid, Balance, Status, last payment date — printable.
8. End of day → **Reports** picks today's date → printable table with grand total.

---

## 11. How files work together

```
Browser (React page)
   │  axios (withCredentials)
   ▼
Express route  ──►  middleware/auth (session)
   │
   ▼
controller  ──►  Mongoose model  ──►  MongoDB
   │
   ▼ JSON
Browser updates UI / opens Bill modal / prints report
```

- **Route** = the URL surface, nothing more.
- **Controller** = the only place that talks to models, runs validation, and applies `recomputeStatus`.
- **Model** = schema, indexes, hooks (bcrypt), instance methods (compare).
- **Middleware** = cross-cutting concerns (auth guard, password validator).
- **Config** = environment (Mongo URI, session secret, client URL).

---

## 12. Run locally

```
# Backend
cd backend-project
cp .env.example .env
npm install
npm run dev        # http://localhost:5000

# Frontend
cd frontend-project
cp .env.example .env
npm install
npm run dev        # http://localhost:5173
```
Requires MongoDB at `mongodb://127.0.0.1:27017/CRPMS`.

---

## 13. Checklist coverage

| # | Requirement | Where |
|---|---|---|
| 1 | ERD with PK/FK & cardinalities | `CRPMS_ERD.png` |
| 2 | DB `CRPMS` with 4 data collections | `backend-project/models/` |
| 4 | React env (Vite + Tailwind) | `frontend-project/` |
| 5 | Node + Express runtime | `backend-project/server.js` |
| 6 | UI pages Login/Car/Service/ServiceRecord/Payment/Reports/Logout + responsive + validation + tables | `src/pages/`, `Navbar.jsx`, `DataTable` |
| 7 | `backend-project` / `frontend-project` naming + Insert on Car/Service/ServiceRecord/Payment + full CRUD only on ServiceRecord | routes |
| 8 | Session login + strong + encrypted password | `express-session` + `bcryptjs` + regex |
| 9 | Axios integration | `src/api/client.js` |
| 10 | Service Bill + Daily Service Payment Report | `record.bill`, `report.daily` |

---

## 14. Why this design is "professional"

- **Single source of truth** for `PaymentStatus` — no drift between UI and DB.
- **No silent overpayments** — the API is the gatekeeper.
- **No price duplication** — Service is its own entity.
- **No plaintext passwords** — bcrypt + strong-pwd regex.
- **No mixed concerns** — routes, controllers, models, middleware, config are each one job.
- **One small design system** drives all 8 pages, so the UI feels consistent and responsive.

CRPMS turns SmartPark's paper workflow into a fast, accurate, auditable digital one — ready to print a bill or a daily report at any time.