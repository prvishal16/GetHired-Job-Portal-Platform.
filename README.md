# 🚀 GetHired – Job Portal Platform (MERN Stack)

A full-stack Job Portal Application built using the MERN stack (MongoDB, Express.js, React.js, Node.js).
GetHired enables job seekers to find opportunities and employers to hire the right talent efficiently.

---

## 📌 Features

* 🔐 User Authentication

  * Secure login & registration using JWT
  * Separate roles for Job Seekers & Employers

* 💼 Job Management

  * Browse job listings
  * Post and manage job openings

* 📄 Application System

  * Apply for jobs
  * Track application status
  * Employers can view applicants

* 📱 Responsive UI

  * Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

Frontend: React.js, React Router, Bootstrap
Backend: Node.js, Express.js
Database: MongoDB (MongoDB Atlas)
Authentication: JWT, Bcrypt
Media Storage: Cloudinary
Deployment: Vercel (Frontend), Render (Backend)

---

## ⚙️ Getting Started

### 📋 Prerequisites

* Node.js (v22+ recommended)
* MongoDB Atlas account (or local MongoDB)
* Cloudinary account

---

### 🔧 Installation

1. Clone the repository
   git clone https://github.com/prvishal16

2. Install dependencies

cd backend
npm install

cd ../frontend
npm install

---

### 🔐 Environment Variables

Create a file: backend/config/config.env

Add:

PORT=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_CLOUD_NAME=
FRONTEND_URL=
DB_URL=
JWT_SECRET_KEY=
JWT_EXPIRE=
COOKIE_EXPIRE=

---

### ▶️ Run the Application

Backend:

cd backend
node server.js

Frontend:

cd frontend
npm run dev

---

### 🌐 Access the App

http://localhost:5173

---

## 📂 Project Structure

GetHired/
│
├── backend/
├── frontend/
├── config/
└── README.md

---

## 🤝 Contributing

1. Fork the repository

2. Create your branch
   git checkout -b feature/YourFeature

3. Commit changes
   git commit -m "Add new feature"

4. Push
   git push origin feature/YourFeature

5. Open Pull Request

---

## ⭐ Support

If you like this project, give it a star ⭐

---

## 👨‍💻 Author

P R Vishal
https://github.com/prvishal16

---

## 📌 Project Name

GetHired – Job Portal Platform

```
MIT License

Copyright (c) 2026 P R Vishal

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
