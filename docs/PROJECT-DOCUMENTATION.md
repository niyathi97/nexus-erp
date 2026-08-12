# NEXUS ERP - System Architecture

## 1. Overview

NEXUS ERP is a full-stack ERP/CRM application designed for wholesale and distribution business operations.

The system provides modules for:

- Authentication and role-based access
- Customer CRM
- Product management
- Inventory and stock movements
- Sales challans
- Dashboard and navigation

The application follows a layered architecture with a React frontend, Express backend, Prisma ORM, and PostgreSQL database.

---

## 2. High-Level Architecture

```text
                    User / Browser
                          |
                          v
              +-----------------------+
              |    React Frontend     |
              | TypeScript + Vite     |
              +-----------+-----------+
                          |
                     REST API
                          |
                          v
              +-----------------------+
              |    Express Backend    |
              |      Node.js/TS       |
              +-----------+-----------+
                          |
             +------------+------------+
             |                         |
             v                         v
      +-------------+          +---------------+
      | JWT / RBAC  |          | Prisma ORM    |
      +-------------+          +-------+-------+
                                      |
                                      v
                              +---------------+
                              |  PostgreSQL   |
                              +---------------+

3. Frontend Architecture

The frontend is developed using React and TypeScript.

Main frontend responsibilities:

User login
Dashboard navigation
Customer management
Product management
Stock management
Sales challan management
API communication
Authentication state management
Responsive user interface

The frontend communicates with the backend through REST APIs.

4. Backend Architecture

The backend is developed using Node.js, Express.js and TypeScript.

Main backend responsibilities:

Authentication
JWT token generation and validation
Role-based authorization
Customer APIs
Product APIs
Stock movement APIs
Challan APIs
Input validation
Business logic
Error handling
Database communication

5. Authentication Flow

User
 |
 | Email + Password
 v
POST /api/auth/login
 |
 v
Backend validates credentials
 |
 v
Password verification using bcrypt
 |
 v
JWT token generated
 |
 v
Token returned to frontend
 |
 v
Frontend uses:
Authorization: Bearer <TOKEN>
 |
 v
Protected API endpoints

. Database Architecture

Prisma ORM is used to communicate with PostgreSQL.

Main entities include:

User
Customer
CustomerFollowUp
Product
StockMovement
Challan
ChallanItem
AuditLog

The database maintains relationships between customers, products, stock movements and sales challans.

7. Inventory Flow

Product
   |
   v
Stock IN
   |
   v
Current Stock increases
   |
   v
Stock OUT
   |
   v
Stock availability checked
   |
   +---- Insufficient ----> Error
   |
   +---- Available -------> Stock decreases

The system prevents stock from becoming negative.

8. Sales Challan Flow
Select Customer
       |
       v
Add Products
       |
       v
Enter Quantities
       |
       v
Create Challan
       |
       +------> DRAFT
       |
       v
Confirm Challan
       |
       v
Validate Stock
       |
       +------> Insufficient Stock
       |                 |
       |                 v
       |               Error
       |
       v
Reduce Stock
       |
       v
CONFIRMED

When a challan is confirmed, the system validates stock availability and reduces the corresponding inventory.

9. Docker Architecture

The application is containerized using Docker Compose.

                  Browser
                     |
                     v
          +---------------------+
          | Frontend Container  |
          | React + Nginx       |
          | Port: 3000          |
          +----------+----------+
                     |
                  REST API
                     |
                     v
          +---------------------+
          | Backend Container   |
          | Node + Express      |
          | Port: 5000          |
          +----------+----------+
                     |
                     v
                PostgreSQL

Docker provides separate containers for the frontend and backend.

10. Security Architecture

The application uses:

JWT authentication
bcrypt password hashing
Role-based access control
Protected API routes
Input validation
Environment variables for configuration
Stock validation

Sensitive configuration values are stored in environment variables rather than source code.

11. Deployment
Local Development

Frontend:

http://localhost:5173

Backend:

http://localhost:5000
Docker

Frontend:

http://localhost:3000

Backend:

http://localhost:5000

Health check:

http://localhost:5000/api/health
12. Technology Stack
Layer	Technology
Frontend	React
Language	TypeScript
Build Tool	Vite
Backend	Node.js
API Framework	Express.js
Authentication	JWT
Password Security	bcrypt
ORM	Prisma
Database	PostgreSQL
Containerization	Docker
Web Server	Nginx
API Style	REST
13. Project Structure
nexus-erp/
|
+-- backend/
|   +-- prisma/
|   +-- src/
|       +-- routes/
|       +-- middleware/
|       +-- services/
|       +-- server.ts
|
+-- frontend/
|   +-- src/
|       +-- components/
|       +-- context/
|       +-- hooks/
|       +-- layouts/
|       +-- pages/
|       +-- services/
|
+-- docs/
+-- postman/
+-- docker-compose.yml
+-- README.md
+-- .gitignore

Save and close.

---

### STEP 155 — Create database documentation

Run:

```cmd
notepad docs\database-schema.md

Paste:

# NEXUS ERP - Database Schema

## 1. Overview

NEXUS ERP uses PostgreSQL as the relational database and Prisma ORM for database access.

The database is designed to support authentication, customer management, product management, inventory operations and sales challans.

---

## 2. Main Entities

### User

Stores application users and their roles.

Important information includes:

- User ID
- Name
- Email
- Password hash
- Role
- Active status
- Created date

Supported roles:

- ADMIN
- SALES
- WAREHOUSE
- ACCOUNTS

---

### Customer

Stores customer and business information.

Important fields include:

- Customer ID
- Name
- Mobile
- Email
- Business name
- GST number
- Customer type
- Address
- Status
- Follow-up date
- Notes
- Created by
- Created date

---

### CustomerFollowUp

Stores customer follow-up information.

A customer can have follow-up records associated with their CRM activity.

---

### Product

Stores product and inventory information.

Important fields include:

- Product ID
- Product name
- SKU
- Category
- Unit price
- Current stock
- Minimum stock
- Warehouse location
- Status
- Created by
- Created date

---

### StockMovement

Records changes made to product inventory.

Important fields include:

- Movement ID
- Product
- Quantity
- Movement type
- Reason
- Created by
- Timestamp

Movement types:

```text
IN
OUT
Challan

Stores sales challan information.

Important fields include:

Challan ID
Challan number
Customer
Total quantity
Status
Created by
Created date

Possible statuses include:

DRAFT
CONFIRMED
CANCELLED
ChallanItem

Stores the individual products and quantities associated with a challan.

A challan can contain multiple items.

Important information includes:

Challan
Product
Quantity
Product snapshot information

Product snapshot information ensures that the challan retains the relevant product information used when the challan was created.

AuditLog

Stores information about important system actions for auditing and traceability.

3. Relationships
User
 |
 +---- Customer
 |
 +---- Product
 |
 +---- StockMovement
 |
 +---- Challan
 |
 +---- AuditLog


Customer
 |
 +---- CustomerFollowUp
 |
 +---- Challan


Product
 |
 +---- StockMovement
 |
 +---- ChallanItem


Challan
 |
 +---- Customer
 |
 +---- ChallanItem


ChallanItem
 |
 +---- Product
4. Inventory Relationship
Product
   |
   +---- StockMovement
   |
   +---- ChallanItem

Stock movements maintain the inventory history.

Challan confirmation can reduce the current stock of the associated products.

5. Challan Relationship
Customer
    |
    v
Challan
    |
    +---- ChallanItem
              |
              +---- Product

A single customer can have multiple challans.

A single challan can contain multiple products.

6. Business Rules
Stock Validation

Stock cannot become negative.

When a stock OUT operation or confirmed challan requires more stock than available, the API returns an error.

Example:

Insufficient stock.
Available stock: <quantity>
Challan Confirmation

When a challan is confirmed:

Customer is validated.
Products are validated.
Requested quantities are validated.
Available stock is checked.
Stock is reduced.
Challan is confirmed.
7. Database Technology
Database: PostgreSQL
ORM: Prisma

Prisma is used for:

Database queries
Schema management
Migrations
Type-safe database access

Save and close.

---

### STEP 156 — Create testing documentation

Run:

```cmd
notepad docs\testing.md

Paste:

# NEXUS ERP - Testing Documentation

## 1. Testing Overview

The application was tested across authentication, customer management, product management, inventory, sales challans, API validation and Docker deployment.

---

## 2. Authentication Tests

| Test Case | Expected Result | Status |
|---|---|---|
| Admin login with valid credentials | Login successful | PASS |
| Login with invalid credentials | Authentication error | PASS |
| Access protected API without token | Authentication error | PASS |
| Access `/auth/me` with valid token | User information returned | PASS |
| Access `/auth/me` with invalid token | Token validation error | PASS |

---

## 3. Customer Tests

| Test Case | Expected Result | Status |
|---|---|---|
| List customers | Customer list returned | PASS |
| Create customer | Customer created successfully | PASS |
| Search customers | Matching customers returned | PASS |
| Invalid customer request | Validation/error response | PASS |

---

## 4. Product Tests

| Test Case | Expected Result | Status |
|---|---|---|
| List products | Product list returned | PASS |
| Create product | Product created successfully | PASS |
| Search products | Matching products returned | PASS |
| Product validation | Invalid data rejected | PASS |

---

## 5. Inventory Tests

| Test Case | Expected Result | Status |
|---|---|---|
| Stock IN | Stock increases | PASS |
| Stock OUT | Stock decreases | PASS |
| Stock movement logging | Movement recorded | PASS |
| Stock OUT greater than available stock | Request rejected | PASS |
| Negative stock prevention | Negative inventory prevented | PASS |

Example validation tested:

```text
Requested quantity: 100
Available stock: 60

Result:
Insufficient stock. Available stock: 60
6. Sales Challan Tests
Test Case	Expected Result	Status
Create draft challan	Draft created	PASS
Invalid customer	Request rejected	PASS
Add multiple products	Items accepted	PASS
Confirm challan	Challan confirmed	PASS
Confirm with insufficient stock	Request rejected	PASS
Confirmed challan reduces stock	Inventory updated	PASS
7. API Health Test

Endpoint:

GET /api/health

Expected response:

{
  "success": true,
  "message": "NEXUS ERP API is running"
}

Status:

PASS
8. Frontend Tests

The following frontend workflows were tested:

Login
Dashboard navigation
Customer management
Product management
Stock management
Challan management
Protected routes
Form submission
Error handling

Status:

PASS
9. Docker Tests

Docker functionality was tested successfully.

Backend Container
Status: PASS
Port: 5000
Frontend Container
Status: PASS
Port: 3000
Docker Health Check
http://localhost:5000/api/health

Status:

PASS
Docker Login

The application login was successfully tested through the Docker frontend.

http://localhost:3000

Status:

PASS
10. Production Build Tests
Frontend
npm run build

Result:

Build successful
Backend
npm run build

Result:

Build successful

11. Summary

The main ERP workflows have been tested successfully, including:

Authentication
Customer CRM
Product management
Inventory management
Stock validation
Sales challans
Automatic stock reduction
API health check
Docker deployment
Frontend production build
Backend production build

Save and close.

---

### STEP 157 — Verify the documentation files

Run:

```cmd
dir docs
