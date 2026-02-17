# PrimeTrade.ai-Assignment

# 🧑‍💻 Backend Developer Assignment – Full Stack Implementation

## 📌 Overview

This project is a backend-focused full-stack application built as part of a backend developer internship assignment.
It demonstrates secure authentication, role-based authorization, and CRUD operations for a secondary entity with a scalable and modular backend architecture.

The backend is the primary focus .

---

# 🚀 Tech Stack

## Backend

* **Node.js**
* **Express.js**
* **TypeScript**
* **MongoDB + Mongoose**
* **JWT Authentication**
* **bcrypt (password hashing)**
* **Zod (validation)**

## Tools

* Postman (API testing & documentation))
* GitHub for version control

---

# 🔐 Core Features Implemented

## ✅ Authentication APIs

* User registration
* Login with JWT generation
* Password hashing using bcrypt
* Token verification middleware

## ✅ Role-Based Access Control

* Roles supported:

  * USER
  * ADMIN
* Admin-only routes protected using middleware
* Token contains `userId` and `roles`

## ✅ CRUD for Secondary Entity

CRUD APIs implemented for **Products**:

* Create product
* Get all products
* Get product by ID
* Update product
* Delete product

Category module also implemented.

All protected routes require authentication.

---

# 🗄️ Database Schema

## User

```
id
name
password (hashed)
roles [USER | ADMIN]
createdAt
updatedAt
```

## Product

```
id
name
price
details
stockQuantity
categoryId
createdAt
updatedAt
```

## Category

```
id
name
createdAt
updatedAt
```

---

# 🔑 API Endpoints

## Auth

```
POST /api/v1/auth/register
POST /api/v1/auth/login
```

## Products

```
POST   /api/v1/products        (ADMIN)
GET    /api/v1/products
GET    /api/v1/products
PUT    /api/v1/products    (ADMIN)
DELETE /api/v1/products/    (ADMIN)
```

## Categories

```
POST /api/v1/categories (ADMIN)
GET  /api/v1/categories
```

---

# 🔐 Authentication Flow

1. User registers
2. Password is hashed using bcrypt
3. Login returns JWT token
4. Client sends token in header:

```
Authorization: Bearer <token>
```

5. Middleware verifies token
6. Role middleware checks permissions

---

# 🛡️ Security & Best Practices

* Password hashing with bcrypt
* JWT token authentication
* Role-based authorization
* Input validation using Zod
* Centralized error handling
* Protected routes
* Modular service-layer architecture

---

# 📈 Scalability Notes

The project follows a modular structure that can scale easily.

Future improvements:

* Redis caching
* Docker containerization
* Rate limiting
* Logging (Winston)
* Microservices architecture
* Load balancing

---

# ⚙️ Setup Instructions

## 1️⃣ Clone Repository

```
git clone <repo-url>
cd project
```

## 2️⃣ Install Dependencies

```
npm install
```

## 3️⃣ Create `.env`

```
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/backend_assignment
JWT_SECRET=secret
```

## 4️⃣ Run Server

```
npm run start
```

Server runs at:

```
http://localhost:5000
```

---

# 📦 Deliverables

* Backend with authentication & CRUD
* Role-based access control
* GitHub repository with README

---

# 🧠 Design Decisions

* Service-layer pattern for separation of concerns
* Middleware-based authentication & authorization
* DTO-based validation
* Consistent error handling
* Scalable folder structure

---

# 🏁 Final Notes

This project demonstrates:

* Secure backend authentication
* Role-based authorization
* RESTful API design
* Clean architecture
* Validation & error handling
* Scalable backend structure

Built with maintainability and scalability in mind.
