# Helicore MERN Starter

Production-ready MERN starter template with:

- Responsive React UI (Vite + Tailwind + React Router)
- Robust Node.js backend (Express + MongoDB + JWT + RBAC)
- Validation, security middleware, centralized error handling
- Scalable folder structure for adding feature modules

## Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, Axios, React Router
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Helmet, CORS, rate limiting

## Quick Start

1. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`

2. Configure environment:
   - copy `backend/.env.example` to `backend/.env`

3. 🗄️ Setup MongoDB Database:
   - Create a database named **helicore**
   - If using MongoDB locally:
     ```
     mongodb://localhost:27017/helicore
     ```
   - Add this to your `.env` file:
     ```
     MONGO_URI=mongodb://localhost:27017/helicore
     ```

4. Run apps:
   - backend: `npm run dev`
   - frontend: `npm run dev`

---

## Default Admin Seed

Use `POST /api/v1/auth/register` to create a user, then set role to `admin` in DB for admin routes.