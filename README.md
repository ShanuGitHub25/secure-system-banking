# 🏦 JANTA BANK

### Secure Banking Management System

A full-stack **MERN-based secure banking application** designed to simulate core digital banking operations with a strong focus on **authentication, authorization, secure transaction processing, responsive UI/UX, and administrative monitoring**.

> **JANTA BANK — Banking Made Simple**

---

## 📸 Project Preview

### User Dashboard

<img width="1244" height="927" alt="image" src="https://github.com/user-attachments/assets/c30fa5f5-c19c-4227-a7af-753e4d4a6023" />


### Admin Dashboard

<img width="1906" height="963" alt="image" src="https://github.com/user-attachments/assets/07730e9a-ae08-442c-86e9-188e3171c016" />


---

# ✨ Features

## 👤 User Features

* Secure user registration
* JWT-based login authentication
* Password hashing using bcrypt
* User profile management
* Change password
* Auto-generated account number
* Account type and currency information
* Account balance management
* Account freeze protection
* Logout functionality
* Responsive banking dashboard

## 💰 Banking Operations

### Deposit

Users can deposit money into their accounts with:

* Amount validation
* Balance update
* Transaction creation
* Unique transaction reference
* Transaction status
* Description and transaction metadata

### Withdraw

Users can withdraw funds with:

* Positive amount validation
* Insufficient balance protection
* Frozen account protection
* Balance update
* Transaction recording

### Transfer

Users can transfer money between registered accounts using the receiver's account number.

The transfer validates:

* Receiver existence
* Sender authentication
* Sender account status
* Receiver account status
* Self-transfer prevention
* Sufficient balance
* Transaction consistency

MongoDB transactions are used to support atomic banking operations when the database deployment supports them.

## 📜 Transaction History

Users can view their banking activity including:

* Deposits
* Withdrawals
* Transfers
* Transaction reference numbers
* Amount
* Status
* Sender/receiver information
* Date and time
* Description

---

# 👨‍💼 Admin Features

JANTA BANK includes a dedicated administrative interface.

### Admin Dashboard

Provides an overview of:

* Total users
* Total transactions
* System status
* Recent transactions

### User Management

Administrators can:

* View all users
* View individual user information
* Freeze user accounts
* Unfreeze user accounts
* View account status
* Monitor user balances

### Transaction Monitoring

Administrators can:

* View all transactions
* Filter transaction types
* Filter transaction status
* Review sender and receiver information
* Monitor transaction references and amounts

---

# 🔐 Security Features

Security is a major focus of the project.

Implemented controls include:

### Authentication

* JWT-based authentication
* Protected API routes
* Token expiration handling
* Invalid token handling
* Frozen-account restrictions

### Password Security

* Password hashing using bcrypt
* Passwords excluded from normal user queries
* Passwords never returned in API responses

### Authorization

* Role-based access control
* Separate `user` and `admin` roles
* Admin-only endpoints
* Server-side authorization checks
* Protection against unauthorized admin access

### API Security

* Helmet security headers
* CORS configuration
* Express rate limiting
* Input validation using Express Validator
* MongoDB/NoSQL injection protection
* XSS protection
* HTTP Parameter Pollution protection
* Request body size limits
* Centralized error handling

### Transaction Security

* Balance validation
* Insufficient funds protection
* Account freeze checks
* Self-transfer prevention
* MongoDB session/transaction support
* Atomic transfer processing when replica-set transaction support is available

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────────┐
                    │     JANTA BANK UI       │
                    │      React + Vite       │
                    └────────────┬────────────┘
                                 │
                         REST API / HTTP
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │      Express.js API     │
                    │      Node.js Server     │
                    └────────────┬────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
              ▼                  ▼                  ▼
       Authentication      Business Logic      Admin APIs
          JWT/bcrypt        Transactions       RBAC
              │                  │                  │
              └──────────────────┼──────────────────┘
                                 ▼
                    ┌─────────────────────────┐
                    │        Mongoose         │
                    └────────────┬────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │       MongoDB            │
                    │    Banking Database      │
                    └─────────────────────────┘
```

---

# 🛠️ Technology Stack

## Frontend

* React.js
* Vite
* JavaScript
* CSS
* Responsive UI
* React-based authentication state management

## Backend

* Node.js
* Express.js
* Mongoose
* REST APIs
* JWT
* bcrypt / bcryptjs

## Database

* MongoDB
* MongoDB Compass for local database management
* MongoDB replica set for transaction support

## Security

* Helmet
* CORS
* Express Rate Limit
* Express Validator
* MongoDB sanitization
* XSS protection
* HPP
* JWT
* bcrypt

## API Development

* Swagger / OpenAPI
* Postman

---

# 📁 Project Structure

```text
SECURE SYSTEM BANKING/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── constants/
│   │   ├── roles.js
│   │   ├── transactionStatus.js
│   │   └── transactionType.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── services/
│   │   ├── adminService.js
│   │   ├── authService.js
│   │   ├── transactionService.js
│   │   └── userService.js
│   │
│   ├── swagger/
│   │   └── swagger.js
│   │
│   ├── utils/
│   │   ├── apiResponse.js
│   │   ├── generateAccountNumber.js
│   │   ├── generateReference.js
│   │   ├── generateToken.js
│   │   └── validate.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── transactionValidator.js
│   │   └── userValidator.js
│   │
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   └── secure-banking/
│       ├── src/
│       │   ├── components/
│       │   ├── context/
│       │   ├── hooks/
│       │   ├── layouts/
│       │   ├── pages/
│       │   │   ├── admin/
│       │   │   ├── auth/
│       │   │   └── user/
│       │   ├── services/
│       │   ├── styles/
│       │   └── App.jsx
│       │
│       ├── public/
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
│
└── README.md
```

---

# 🔑 Core API Endpoints

## Authentication

| Method | Endpoint                    | Description               |
| ------ | --------------------------- | ------------------------- |
| POST   | `/api/auth/register`        | Register a new user       |
| POST   | `/api/auth/login`           | Login                     |
| GET    | `/api/auth/profile`         | Get authenticated profile |
| PUT    | `/api/auth/profile`         | Update profile            |
| PUT    | `/api/auth/change-password` | Change password           |

## Transactions

| Method | Endpoint                     | Description             |
| ------ | ---------------------------- | ----------------------- |
| POST   | `/api/transactions/deposit`  | Deposit money           |
| POST   | `/api/transactions/withdraw` | Withdraw money          |
| POST   | `/api/transactions/transfer` | Transfer money          |
| GET    | `/api/transactions/history`  | Get transaction history |

## Admin

| Method | Endpoint                      | Description          |
| ------ | ----------------------------- | -------------------- |
| GET    | `/api/users`                  | Get all users        |
| GET    | `/api/users/:id`              | Get user by ID       |
| PUT    | `/api/users/freeze/:id`       | Freeze account       |
| PUT    | `/api/users/unfreeze/:id`     | Unfreeze account     |
| GET    | `/api/users/transactions/all` | Get all transactions |

## Health & Documentation

```text
GET /api/health
```

Swagger:

```text
http://localhost:8080/api-docs
```

---

# 🔄 Transaction Flow

## Deposit

```text
User
 ↓
POST /deposit
 ↓
Authentication
 ↓
Validate amount
 ↓
Check account status
 ↓
Increase balance
 ↓
Create transaction
 ↓
Return updated balance
```

## Withdraw

```text
User
 ↓
POST /withdraw
 ↓
JWT authentication
 ↓
Validate amount
 ↓
Check frozen status
 ↓
Check available balance
 ↓
Decrease balance
 ↓
Create transaction
 ↓
Return result
```

## Transfer

```text
User A
  │
  │ Transfer ₹X
  ▼
Validate receiver
  │
  ├── Check sender
  ├── Check receiver
  ├── Check frozen status
  ├── Check self-transfer
  └── Check balance
          │
          ▼
   MongoDB Transaction
          │
     ┌────┴─────┐
     ▼          ▼
Debit A       Credit B
     │          │
     └────┬─────┘
          ▼
   Create Transaction
          │
          ▼
        Commit
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the backend.

Example:

```env
PORT=8080

MONGO_URI=mongodb://localhost:27017/banking

JWT_SECRET=YOUR_LONG_RANDOM_SECRET
JWT_EXPIRES_IN=1d

NODE_ENV=development

CLIENT_URL=http://localhost:5173
```

> Never commit your real `.env` file to GitHub.

Create a safe `.env.example` instead:

```env
PORT=8080
MONGO_URI=
JWT_SECRET=
JWT_EXPIRES_IN=1d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

# 🗄️ Local MongoDB Replica Set

The application uses MongoDB transactions for banking operations such as transfers.

For local development, MongoDB is configured as a single-node replica set:

```text
Replica Set Name: rs0
Host: 127.0.0.1:27017
State: PRIMARY
Database: banking
```

Verify the replica set:

```bash
mongosh --eval "rs.status()"
```

You should see:

```text
set: rs0
stateStr: PRIMARY
```

---

# 🚀 Installation & Setup

## 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd "Secure System Banking"
```

## 2. Install backend dependencies

```bash
cd Backend
npm install
```

## 3. Configure environment variables

Create:

```text
Backend/.env
```

using the variables shown above.

## 4. Start MongoDB

Make sure your local MongoDB server is running and configured as the `rs0` replica set.

## 5. Start backend

```bash
npm run dev
```

Backend:

```text
http://localhost:8080
```

## 6. Start frontend

Open another terminal:

```bash
cd Frontend/secure-banking
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🧪 Testing

The project was tested through API and browser-based end-to-end flows.

Validated functionality includes:

* User registration
* User login
* JWT authentication
* Protected routes
* Dashboard
* Deposit
* Withdraw
* Transfer
* Transaction history
* Logout
* Admin authentication
* Admin dashboard
* User management
* Freeze account
* Unfreeze account
* Frozen account protection
* Admin transaction monitoring

Frontend production build:

```bash
npm run build
```

---

# 🧰 API Testing

Postman can be used to test all APIs.

Recommended testing sequence:

```text
Register
   ↓
Login
   ↓
Copy JWT
   ↓
Bearer Token
   ↓
Profile
   ↓
Deposit
   ↓
Withdraw
   ↓
Transfer
   ↓
History
   ↓
Admin APIs
```

Swagger documentation is also available at:

```text
http://localhost:8080/api-docs
```

---

# 🔒 Security Architecture

```text
                    Request
                       │
                       ▼
                  CORS / Helmet
                       │
                       ▼
                Rate Limiting
                       │
                       ▼
               Input Validation
                       │
                       ▼
               JWT Authentication
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
         User Role           Admin Role
             │                   │
             ▼                   ▼
       User Operations     Admin Operations
             │                   │
             └─────────┬─────────┘
                       ▼
                    Mongoose
                       │
                       ▼
                    MongoDB
```

---

# 🛡️ Security Practices

The project incorporates controls intended to address common web application security risks, including:

* Broken access control protection
* Authentication protection
* Password hashing
* JWT authentication
* Input validation
* Rate limiting
* Secure HTTP headers
* NoSQL injection protection
* XSS protection
* HPP protection
* Secure error handling
* Role-based authorization
* Banking transaction validation

> Security controls should still be independently reviewed and tested before production deployment.

---

# 🎨 UI / UX

JANTA BANK uses a modern digital banking interface inspired by contemporary banking UX patterns.

Design principles include:

* Responsive layouts
* Banking dashboard
* Account summary cards
* Quick action cards
* Transaction activity
* Admin operations dashboard
* Accessible forms
* Mobile-friendly layouts
* Consistent visual system
* JANTA BANK branding

### Design Reference

The UI/UX was inspired by patterns commonly seen in modern banking websites, including Citi's public banking experience.

The implementation is an original **JANTA BANK** design and does not use Citi logos, proprietary assets, or branding.

---

# 📊 Project Highlights

### Functional

* Full-stack MERN architecture
* REST API
* Authentication
* Authorization
* Banking transactions
* Admin management
* Responsive frontend

### Security

* JWT
* bcrypt
* Role-based access control
* Rate limiting
* Helmet
* Input validation
* MongoDB transaction support

### Developer Experience

* Swagger API documentation
* Postman testing
* Modular backend architecture
* Service/controller separation
* Reusable frontend components

---

# 🧠 What I Learned

This project provided practical experience in:

* MERN stack development
* REST API design
* JWT authentication
* Role-based authorization
* Password security
* MongoDB schema design
* MongoDB transactions
* Secure banking workflows
* React state management
* Responsive UI/UX
* API testing
* Security-focused development
* Debugging frontend/backend integration issues

---

# 🚧 Future Improvements

Possible future improvements include:

* Refresh token architecture
* MFA / OTP authentication
* Email verification
* Password reset workflow
* Login/device activity tracking
* Advanced audit logging
* Transaction notifications
* Fraud/anomaly detection
* Automated security testing
* Automated unit/integration tests
* CI/CD pipeline
* Production deployment
* Centralized monitoring and alerting

---

# 📌 Disclaimer

This project is a **learning and portfolio application** created to demonstrate secure full-stack development and banking-system concepts.

It is **not intended to process real financial transactions or hold real customer funds**.

---

# 👨‍💻 Author

**Karri Chaitanya**

GitHub: https://github.com/ShanuGitHub25)

LinkedIn: https://www.linkedin.com/in/karri-chaitanya-364729203/

---

# ⭐ If you found this project useful

Give the repository a ⭐ and feel free to explore the implementation.

**JANTA BANK — Banking Made Simple.**
