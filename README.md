# NEXUS ERP

A role-based Enterprise Resource Planning (ERP) system designed for small and medium-sized businesses.

NEXUS ERP provides centralized management of customers, products, inventory, stock movements, and sales challans through a secure web-based application.

---

## 🚀 Features

### 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control
- Admin, Sales, Warehouse and Accounts roles
- Protected API routes
- Password hashing using bcrypt
- Active/inactive user status

### 👥 Customer CRM

- Create customers
- Customer type management
- Customer status management
- Search customers
- GST number support
- Business information
- Customer notes
- Customer follow-up support

### 📦 Product Management

- Create products
- Unique SKU
- Product categories
- Unit pricing
- Current stock tracking
- Minimum stock levels
- Warehouse locations
- Low-stock indication
- Product search

### 📊 Inventory Management

- Stock IN movements
- Stock OUT movements
- Movement reasons
- Automatic stock updates
- Negative stock prevention
- Low-stock detection
- Stock movement tracking

### 🧾 Sales Challans

- Create draft challans
- Confirm challans
- Customer selection
- Multiple products per challan
- Quantity management
- Automatic challan numbering
- Stock validation
- Automatic stock reduction on confirmation
- Product snapshot information

### 📈 Dashboard

- Centralized ERP dashboard
- User and role information
- Module navigation
- Responsive interface

### 🐳 Docker

- Dockerized backend
- Dockerized frontend
- Docker Compose configuration
- Node.js backend container
- Nginx frontend container
- Separate frontend and backend services

---

# 🛠️ Technology Stack

## Frontend

- React
- TypeScript
- Vite
- CSS
- Nginx

## Backend

- Node.js
- Express.js
- TypeScript
- JWT
- bcrypt
- Zod

## Database

- PostgreSQL
- Prisma ORM

## DevOps

- Docker
- Docker Compose

---

# 📁 Project Structure

```text
nexus-erp/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── generated/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── server.ts
│   │
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Customers.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── Stock.tsx
│   │   │   └── Challans.tsx
│   │   └── App.tsx
│   │
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
│
├── docs/
├── postman/
├── docker-compose.yml
├── .gitignore
└── README.md
