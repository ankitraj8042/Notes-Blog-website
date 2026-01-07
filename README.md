# 📝 Notes/Blog REST API

A full-stack notes management application built with Node.js, Express, MongoDB, and React.

## 🚀 Features

- 🔐 JWT Authentication
- 📝 Full CRUD Operations
- ✅ Input Validation
- 🗄️ MongoDB Atlas Database
- ⚛️ React Frontend

## 🛠️ Tech Stack

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs  
**Frontend:** React, Vite, CSS3

## 📁 Structure

```
├── backend/          # Express REST API
│   ├── config/       # Database & app config
│   ├── controllers/  # Route handlers
│   ├── middleware/   # Auth & validation
│   ├── models/       # Mongoose schemas
│   └── routes/       # API routes
│
└── frontend/         # React application
    └── src/          # Components & styles
```

## 🚀 Quick Start

### Local Development

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Create note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |

## 🌐 Deployment

- **Backend:** Deploy to Render/Railway
- **Frontend:** Deploy to Vercel/Netlify

## 📄 License

MIT
