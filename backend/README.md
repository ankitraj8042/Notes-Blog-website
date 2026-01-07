# Blog/Notes REST API - Assignment 3

A full-stack RESTful API for managing blog posts and notes, built with Node.js, Express, MongoDB, and React.

## 🚀 Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 📝 **Full CRUD Operations** - Create, Read, Update, Delete notes
- ✅ **Input Validation** - Request validation using express-validator
- 🛡️ **Error Handling** - Global error handling middleware
- 🗄️ **MongoDB Atlas** - Cloud database storage
- ⚛️ **React Frontend** - Modern, vibrant UI with Vite

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Tokens (JWT)
- bcryptjs (password hashing)
- express-validator

### Frontend
- React 18
- Vite
- CSS3 with custom design system

## 📁 Project Structure

```
assignment3/
├── backend/
│   ├── server.js              # Express server entry point
│   ├── package.json           # Backend dependencies
│   ├── config/
│   │   ├── config.js          # Configuration settings
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   └── notesController.js # CRUD logic
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   ├── validation.js      # Input validation
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Note.js            # Note schema
│   └── routes/
│       ├── auth.js            # Auth endpoints
│       └── notes.js           # Notes endpoints
│
└── frontend/
    ├── src/
    │   ├── App.jsx            # Main app component
    │   ├── Auth.jsx           # Login/Register components
    │   ├── Dashboard.jsx      # Notes dashboard
    │   ├── AuthContext.jsx    # Auth state management
    │   ├── api.js             # API service
    │   └── index.css          # Vibrant UI styles
    └── package.json           # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Clone/Navigate to the project:**
   ```bash
   cd assignment3
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start Backend Server (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs at: `http://localhost:5000`

2. **Start Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs at: `http://localhost:5173`

3. **Open the app:** Navigate to `http://localhost:5173`

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Notes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/notes` | Get all notes | Public |
| GET | `/api/notes/:id` | Get single note | Public |
| POST | `/api/notes` | Create note | Private |
| PUT | `/api/notes/:id` | Update note | Private |
| DELETE | `/api/notes/:id` | Delete note | Private |

---

## 🧪 Testing the API

### Using PowerShell

```powershell
# Register a new user
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -ContentType "application/json" -Body '{"name": "Test User", "email": "test@example.com", "password": "password123"}'

# Login
$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email": "test@example.com", "password": "password123"}'
$token = $response.data.token

# Get all notes
Invoke-RestMethod -Uri "http://localhost:5000/api/notes" -Method GET

# Create a note (with auth)
$headers = @{ Authorization = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:5000/api/notes" -Method POST -ContentType "application/json" -Headers $headers -Body '{"title": "My Note", "content": "Note content", "tags": ["test"]}'
```

---

## 🎨 UI Features

- **Light Vibrant Theme** - Clean, modern design with soft gradients
- **Responsive Design** - Works on desktop and mobile
- **Micro-animations** - Smooth hover effects and transitions
- **Form Validation** - Real-time validation feedback

---

## 📋 Assignment Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| RESTful Routes | ✅ | GET, POST, PUT, DELETE for notes |
| Middleware for Validation | ✅ | express-validator for all inputs |
| Optional Authentication | ✅ | JWT-based auth with bcrypt |
| Backend API | ✅ | Node.js + Express |
| Database | ✅ | MongoDB Atlas |

---

## 👤 Author

Assignment 3 - Node.js & Express RESTful API
Web Development Course
