# Little Steps — Daycare Booking Platform

A full-stack MERN application for booking verified daycare centers. Parents search and book;
providers manage centers, caregivers and bookings; admins verify providers and oversee the platform.

## Stack
- **Frontend:** React 18 + Vite, Tailwind CSS, Redux Toolkit, React Router, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, Multer (local file uploads)

## Project structure
```
little-steps/
├── client/     React frontend
├── server/     Express API
└── README.md
```

## Getting started

### 1. Backend
```bash
cd server
npm install
cp .env.example .env      # edit MONGO_URI / JWT_SECRET if needed
npm run seed               # optional: creates demo admin/provider/parent + one center
npm run dev                 # starts API on http://localhost:5000
```
Requires a MongoDB instance reachable at `MONGO_URI` (local install or MongoDB Atlas).

Demo accounts after seeding (password for all: `password123`):
- admin@littlesteps.com
- provider@littlesteps.com (pre-approved, can create centers immediately)
- parent@littlesteps.com

### 2. Frontend
```bash
cd client
npm install
cp .env.example .env      # points to http://localhost:5000/api by default
npm run dev                 # starts app on http://localhost:5173
```

## What's implemented
- JWT authentication with role-based authorization (parent / provider / admin)
- Provider registration + admin verification workflow before centers can be created
- Center CRUD with photo uploads, search/filter (text, age group, price), capacity tracking
- Caregiver management per center
- Children profiles for parents
- Booking flow: create, accept/reject/cancel/complete, automatic capacity adjustment
- Reviews tied to completed bookings, with live center rating aggregation
- Notifications for booking and verification events
- Admin dashboard: platform stats, user management, provider verification, center & booking oversight
- Responsive, custom-designed UI (Tailwind, Fredoka + Inter type pairing)

## Not yet built (natural next phases)
- Payments / payment gateway integration (bookings track `paymentStatus` but no processor is wired up)
- Email/SMS notifications (in-app notifications only)
- Map-based search (center lat/lng is stored; a Leaflet map view can be added to Search.jsx)
- Refresh tokens / OTP email verification
- Automated test suite

## API overview
All routes are prefixed with `/api`. See `server/routes/*.js` for the full list — auth, users,
providers, centers, caregivers, children, bookings, reviews, notifications, and admin.
