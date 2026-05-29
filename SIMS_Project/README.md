# SIMS - Stock Inventory Management System

A MERN stack web application for SmartPark in Rubavu District, Rwanda.

## Tech Stack
- **MongoDB** + **Mongoose** (Database)
- **Express.js** (Backend framework)
- **React.js** + **Vite** (Frontend)
- **Node.js** (Runtime)
- **Tailwind CSS** (UI)
- **bcryptjs** (Password hashing)
- **express-session** + **connect-mongo** (Session management)
- **Axios** (HTTP client)

## Color Palette
- Primary: #A35E47 (terracotta)
- Neutral: #9C9A9A, #464646, #000000
- Background: Cream (#FFFDF0)

## Setup

### Prerequisites
- Node.js v18+
- MongoDB (running on localhost:27017)

### Backend
```bash
cd backend-project
npm install
npm run dev    # http://localhost:5000
```

### Frontend
```bash
cd frontend-project
npm install
npm run dev    # http://localhost:5173
```

## Features
- User Auth (Register/Login/Forgot Password)
- Dashboard with stats and navigation cards
- Spare Parts Management (Insert + List)
- Stock In Management (Insert + List)
- Stock Out Management (Full CRUD)
- Daily Stock Status Reports
- Daily Stock Out Reports
- Responsive sidebar layout
