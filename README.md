# 🏠 NoBroker Clone — Full Stack Real Estate Platform

A complete NoBroker-like platform built with **React + Node.js + MongoDB** with **zero brokerage** between owners and tenants/buyers.

---

## 🚀 Features

### For Tenants / Buyers
- 🔍 Browse & search properties with advanced filters (city, BHK, price, type, furnishing)
- ❤️ Save/unsave favourite properties
- 📞 Contact owners directly — no broker, no brokerage
- 💬 Real-time chat with property owners (Socket.IO)
- ✉️ Send inquiries to owners
- 📊 Personal dashboard with saved properties & inquiry tracking

### For Owners
- 🏠 Post properties for FREE (multi-step form with photo upload)
- 🏘️ Manage all listings in one place
- 📋 View & respond to all inquiries
- 💬 Chat with potential buyers/tenants in real-time
- 📊 Track views, contacts, and listing status

### Admin Panel
- 📊 Dashboard with live statistics & charts
- 👥 User Management — view, activate/deactivate, change roles
- 🏠 Property Management — approve, feature, verify, delete listings
- ⏳ Pending property review & approval workflow

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Real-time | Socket.IO |
| Auth | JWT (JSON Web Tokens) |
| Styling | Custom CSS (no frameworks) |
| Notifications | react-hot-toast |

---

## 📁 Project Structure

```
nobroker-clone/
├── backend/
│   ├── src/
│   │   ├── models/         # MongoDB models (User, Property, Message, Inquiry)
│   │   ├── routes/         # Express routes
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/      # Auth, upload middleware
│   │   ├── config/         # DB connection
│   │   ├── utils/          # Seeder
│   │   └── server.js       # Entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # Reusable components (Navbar, Footer, PropertyCard)
    │   ├── context/        # Auth context
    │   ├── pages/          # All pages
    │   │   ├── auth/       # Login, Register
    │   │   ├── properties/ # List, Detail, Post Property
    │   │   ├── dashboard/  # Owner, Tenant, Profile
    │   │   ├── chat/       # Real-time chat
    │   │   └── admin/      # Admin panel
    │   ├── utils/          # API calls, helpers
    │   └── App.js          # Routes & providers
    └── package.json
```

---

## ⚡ Quick Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone / Navigate to project
```bash
cd nobroker-clone
```

### 2. Setup Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
npm install
npm run seed        # Seed demo data (optional)
npm run dev         # Start backend on port 5000
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start           # Start frontend on port 3000
```

### 4. Open in browser
```
http://localhost:3000
```

---

## 🔑 Demo Accounts (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@nobroker.com | Admin@123 |
| Owner | owner1@test.com | Owner@123 |
| Tenant | tenant1@test.com | Tenant@123 |

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/properties | Get all properties (with filters) |
| GET | /api/properties/:id | Get property detail |
| POST | /api/properties | Create property (owner) |
| PUT | /api/properties/:id | Update property |
| DELETE | /api/properties/:id | Delete property |
| POST | /api/inquiries | Send inquiry |
| GET | /api/messages/conversations | Get all conversations |
| POST | /api/messages | Send message |
| GET | /api/admin/stats | Admin dashboard stats |
| GET | /api/admin/users | Get all users (admin) |
| GET | /api/admin/properties | Get all properties (admin) |

---

## 🤝 Contributing

Pull requests welcome! For major changes, please open an issue first.

---

Built with ❤️ — NoBroker Clone
