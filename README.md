# 🚀 Full Stack Task Manager Application

This project is a scalable full-stack web application built as part of the Frontend Developer Internship assignment.

It includes authentication, protected routes, and a dashboard with CRUD operations.

---

## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- TailwindCSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt Password Hashing

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT-based authentication
- Protected routes
- Logout functionality

### 📊 Dashboard
- Display user tasks
- Add new task
- Update task status
- Delete task
- Search and filter tasks
- Live task statistics (Total, Completed, Pending)

### 🛡 Security
- Password hashing using bcrypt
- JWT token validation middleware
- Error handling
- Input validation

---

## 📂 Project Structure
root/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ └── server.js
│
└── frontend/
├── components/
├── pages/
├── services/
└── App.jsx
