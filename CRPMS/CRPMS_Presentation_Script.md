# CRPMS — Presentation Script
**Car Repair Payment Management System for SmartPark (Rubavu, Rwanda)**

## 0. Opening line
> "Good morning. My project is **CRPMS — Car Repair Payment Management System**, a full-stack MERN web application that replaces the paper-based workflow at SmartPark's car repair workshop in Rubavu. It digitizes everything from car registration to the daily service payment report."

## 1. Product in brief
The Car Repair Manager writes on paper every car's plate, type, model, year, driver phone, the mechanic, the service performed, its cost, and how much was paid. CRPMS replaces that with a responsive web app: the manager logs in, registers cars and services once, assigns services to cars, then records each payment. The system automatically computes the **PaymentStatus** (Not Paid / Partially Paid / Fully Paid), produces a printable **Service Bill** per record, and a **Daily Service Payment Report** for any chosen date.

**Key numbers:** 5 entities (User, Car, Service, ServiceRecord, Payment) · 6 menu pages (Cars, Services, ServiceRecord, Payments, Reports, Logout) · stack MERN + Tailwind + bcrypt + Axios.

## 2. Difficulties met
1. **Data model without duplication.** Storing service name & price on every record would corrupt history when a price changes. → I split **Service** into its own entity referenced by `ServiceCode`.
2. **Keeping `PaymentStatus` in sync with `AmountPaid`.** → A single `recomputeStatus(price, paid)` helper is the only place that writes the field.
3. **Preventing overpayment.** → The payment controller refuses any payment that would push `AmountPaid` above `ServicePrice` and tells the user the exact outstanding balance.
4. **Strong, encrypted auth.** → bcrypt(12) in a Mongoose `pre('save')` hook + strong-password regex at the register endpoint + `httpOnly` session cookies.
5. **React ↔ Express wiring.** → Single Axios instance with `withCredentials: true` paired with `cors({ origin: CLIENT_URL, credentials: true })`.
6. **Consistent responsive UI across 8 pages.** → Small design system (`AuthShell`, `Navbar`, `PageHeader`, `DataTable`, `StatusChip`) + tight Tailwind palette.

## 3. End-to-end story of one car
1. Manager logs in → `POST /api/auth/login` → bcrypt verifies, session opens.
2. Registers `RAB123A` on **Cars** (Insert only).
3. Defines `SVC01 — Engine Repair, 60 000 Rwf` on **Services** (Insert only).
4. On **ServiceRecord → New**, picks plate + service → `POST /api/records` creates the record with `AmountPaid=0`, `PaymentStatus="Not Paid"`. The server returns `ServicePrice` to hint the bill.
5. Customer pays 25 000 Rwf → `POST /api/payments`. Status flips to **"Partially Paid"** automatically.
6. Next day, customer pays the remaining 35 000 Rwf → status becomes **"Fully Paid"**.
7. Click **Bill** → modal shows Plate, Service, Date, Price, Paid, Balance, Status, last payment date — printable.
8. End of day: **Reports** picks today's date → printable table with grand total.

## 4. Architecture in one breath
> "React + Vite + Tailwind frontend talks to a Node + Express API via Axios over JSON. The API persists data in MongoDB through Mongoose schemas. Authentication uses bcryptjs and express-session. Backend on `:5000`, frontend on `:5173`."

## 5. Checklist coverage
| # | Requirement | Where |
|---|---|---|
| 1 | ERD with PK/FK & cardinalities | `CRPMS_ERD.png` |
| 2 | Database `CRPMS` with 4 collections | `backend-project/models/` |
| 4 | React env (Vite + Tailwind) | `frontend-project/` |
| 5 | Node.js + Express runtime | `backend-project/server.js` |
| 6 | UI pages Login/Car/Service/ServiceRecord/Payment/Reports/Logout | `src/pages/`, `Navbar.jsx` |
| 6 | Responsive + form validation + tables | Tailwind grid + native validators + `DataTable` |
| 7 | `backend-project` / `frontend-project` naming | yes |
| 7 | Insert on Car/Service/ServiceRecord/Payment | POST endpoints |
| 7 | Update/Delete/Retrieve only on ServiceRecord | `record.routes.js` |
| 8 | Session login, strong + encrypted password | `express-session` + `bcryptjs` + regex |
| 9 | Axios integration | `src/api/client.js` |
| 10 | Service Bill | `GET /api/records/:id/bill` |
| 10 | Daily Service Payment Report | `GET /api/reports/daily` |

## 6. Q&A bank (short answers)
- **Why MongoDB?** Document shape fits records; Mongoose still enforces required fields, uniqueness (`PlateNumber`, `ServiceCode`, `username`) and enums (`PaymentStatus`).
- **How is the password stored?** Never plain — `bcrypt.hash(pwd, 12)` in a Mongoose pre-save hook. A strong-password regex blocks weak inputs before they hit the DB.
- **How is PaymentStatus computed?** `paid <= 0` → "Not Paid"; `paid >= price` → "Fully Paid"; else "Partially Paid". Single helper = single source of truth.
- **Can a record be paid in pieces?** Yes. Payment is its own entity with a 1-to-many link to ServiceRecord. Each Payment row stays in history for the daily report.
- **Overpayment?** Server rejects with the exact outstanding balance.
- **Why session and not JWT?** The brief asks for session-based login. Express-session + httpOnly cookie + Axios `withCredentials: true`.
- **Hardest bug?** CORS + cookies — fixed by aligning `cors({ credentials: true })` with Axios `withCredentials: true`.

## 7. Closing
> "CRPMS turns SmartPark's slow paper workflow into a fast, accurate, auditable digital one — secured with bcrypt and sessions, built around the manager's real routine, and ready to print a bill or a daily report at any time. Thank you."
