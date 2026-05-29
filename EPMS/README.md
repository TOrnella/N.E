# EPMS — Employee Payroll Management System (SmartPark)

Full-stack MERN project for the SmartPark scenario (Rubavu, Rwanda).
Replaces a paper-based payroll process with a secure, automatic web system.

## Stack
- **Backend:** Node.js · Express · MongoDB (Mongoose) · bcryptjs · JWT · CORS · dotenv
- **Frontend:** React (Vite) · React Router · Tailwind CSS · Axios

## Folder layout
```
EPMS/
├── backend-project/      Express API (controllers, routes, models, middleware, config)
└── frontend-project/     React + Tailwind UI
```

## Quick start

### 1) Backend
```bash
cd backend-project
cp .env.example .env          # adjust MONGO_URI / JWT_SECRET if needed
npm install
npm run dev                   # http://localhost:5000
```

### 2) Frontend
```bash
cd frontend-project
npm install
npm run dev                   # http://localhost:5173
```

## Auth flow
1. **Register** → username, email, password (bcrypt-hashed), security answer (bcrypt-hashed)
2. **Login** → JWT token stored in `localStorage`, attached to every Axios request
3. **Forgot password** → verify security answer → set new password

## Features (matches exam checklist)
- CORS, Express, Mongoose, bcrypt, dotenv all installed
- ERD: User, Department, Employee, Salary (1-N: Department→Employee, 1-N: Employee→Salary)
- CRUD: Insert on Employee, Department, Salary; full CRUD (insert, update, delete, retrieve) on Salary
- Monthly payroll report: First/Last name, Position, Department, Net salary
- Responsive Tailwind UI, sidebar nav, header, footer, dashboard quick-nav cards
- Session-style auth via JWT + bcrypt
