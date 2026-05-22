# 🛒 SuperMarket Mangement System

A full-stack **Supermarket Management System** built using modern web technologies. This application is designed to manage real-world retail operations including inventory, billing, suppliers, purchases, and payments through a centralized dashboard.

---

## 📌 Overview

SuperMarket Pro is a scalable and database-driven system that supports both **stock inflow (purchases)** and **stock outflow (sales)**. It ensures efficient inventory tracking and automates operations using database triggers.

The project demonstrates strong DBMS concepts such as:

* Relational schema design (3NF)
* Entity relationships (1:M, M:M)
* Trigger-based automation
* Real-time data handling

---

## 🏗️ Project Structure

```
supermarket-pro/
│
├── frontend/       # React + Vite Admin Dashboard
├── backend/        # Node.js + Express REST API
├── database/       # SQL schema and sample data
```

---

## 🧰 Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Frontend   | React, Vite, Tailwind CSS, DaisyUI |
| Backend    | Node.js, Express.js                |
| Database   | MySQL (XAMPP/phpMyAdmin)           |
| Auth       | JWT (JSON Web Tokens)              |
| Charts     | Recharts                           |
| API Client | Axios                              |

---

## ⚙️ Setup Instructions

### 1️⃣ Database Setup

* Open phpMyAdmin
* Create a database:

```
supermarket
```

* Import SQL file:

```
backend/schema.sql
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=supermarket
JWT_SECRET=secretkey
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

### 4️⃣ Access Application

👉 Frontend: http://localhost:5173
👉 Backend API: http://localhost:5000

---

## 🚀 Features

### 🔐 Authentication

* JWT-based login system
* Secure password handling
* Protected routes

---

### 📦 Inventory Management

* Add, update, delete products
* Category-based organization
* Real-time stock tracking
* Low-stock alerts

---

### 🧾 Billing System

* Generate bills with multiple items
* Automatic total price calculation
* Maintains bill-item relationships

---

### 📥 Purchase Management (Stock IN)

* Record supplier purchases
* Automatically increase stock
* Tracks cost price

---

### 💰 Payment System

* Supports Cash, UPI, Card
* Tracks payment history
* Links payments with bills

---

### 🚚 Supplier Management

* Manage supplier details
* Map suppliers to products (M:M relationship)

---

### 📊 Dashboard & Analytics

* Total products count
* Low stock indicators
* Sales visualization using charts

---

## ⚙️ Database Features

* Normalized schema (up to 3NF)
* Foreign key constraints for integrity
* Many-to-many relationships using junction tables
* Trigger-based automation:

  * Auto reduce stock after sale
  * Auto increase stock after purchase

---

## 🧠 Key Concepts Implemented

* Relational Database Design
* ER Modeling
* Normalization (1NF, 2NF, 3NF)
* REST API Architecture
* Authentication & Authorization
* Full-stack Integration

---

## 🧪 Usage

* Login as admin
* Manage products and inventory
* Create bills and process transactions
* Record purchases and payments
* Monitor dashboard analytics

---

## 🔮 Future Enhancements

* 📱 Mobile app support
* 📦 Barcode scanner integration
* 🔔 Low stock notifications
* 🛍️ Customer loyalty system
* 📊 Advanced analytics dashboard

---

## 👨‍💻 Author

Satyam Pandey
Pari Rawat 
Pragati Mishra
B.Tech CSE Student
Vivekananda Institute of Professional Studies

---

## 🎤 Project Summary

This project demonstrates a real-world supermarket system with both frontend and backend integration, focusing on efficient database design, automation, and user-friendly interface.

---


## Setup

1. Create a MySQL database named `supermarket` or update `backend/.env`.
2. Run the SQL in `backend/schema.sql` against your database.
3. Copy `backend/.env.example` to `backend/.env`.
4. Copy `frontend/.env.example` to `frontend/.env`.
5. Install dependencies in both apps:
   - `cd backend && npm install`
   - `cd frontend && npm install`
6. Start both servers:
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`

## Features

- JWT-based admin authentication
- Customer CRUD with table row autofill
- Product and category management
- Bill + bill items relational order handling
- Inventory view with low-stock indicators
- Dashboard statistics and Recharts analytics
