# Authentication App (MERN Stack)

A full-stack authentication application built using **Node.js, Express, MongoDB, and React**.  
This project implements a complete **JWT-based authentication system** with a clean **glassmorphism UI** on the frontend.

The goal of this project is to understand and demonstrate how authentication works end-to-end, from frontend form handling to secure backend APIs.

---

## ✨ Features

### 🔐 Authentication
- User Signup
- User Login
- Password hashing using bcrypt
- JWT token generation
- Token-based protected routes
- Logout functionality

### 🖥 Frontend
- Signup & Login pages
- Dark glassmorphism UI
- Phone number validation (10 digits)
- Show / Hide password
- Disabled buttons until valid input
- Protected dashboard page
- Automatic redirect based on auth state

### ⚙ Backend
- REST APIs using Express
- MongoDB Atlas integration
- Mongoose models
- JWT middleware for route protection
- CORS enabled
- Proper error handling

---

## 🧰 Tech Stack

### Frontend
- React
- React Router DOM
- JavaScript
- CSS (Glass UI)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- CORS

---

## 📁 Project Structure

Auth-app/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── auth.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── Signup.js
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── .gitignore
└── README.md
