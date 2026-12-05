# Wereb Pharmacy Management System

An offline-first pharmacy management application designed to simplify pharmacy operations, inventory management, sales tracking, purchases, expenses, and business analytics.

## Overview

The Wereb Pharmacy Management System is a full-stack application developed to help manage daily pharmacy operations efficiently. It provides an organized platform for managing medicines, monitoring inventory, recording sales and purchases, tracking expenses, and viewing business analytics.

The application uses an offline-first desktop architecture with cloud synchronization, allowing the pharmacy to continue working without an internet connection and synchronize data when connectivity becomes available.

## Key Features

### 1. Dashboard and Analytics
- View pharmacy business activities.
- Monitor items sold and total revenue.
- Track profit based on purchase prices and actual selling prices recorded during sales.
- Monitor purchases and expenses.

### 2. Medicine Management
- Add and manage medicine records.
- Track medicine quantities and prices.
- Organize medicine inventory.
- Monitor available stock.

### 3. Sales Management
- Record medicine sales.
- Capture the selling price at the time of each sale.
- Track sales transactions.
- Calculate sales revenue and profit.

### 4. Purchase Management
- Record medicine purchases.
- Track purchasing costs.
- Maintain purchase records.

### 5. Expense Management
- Record pharmacy expenses.
- Monitor business expenses.

### 6. User Authentication and Authorization
- Secure user authentication.
- Role-based access control.
- Separate Admin and Seller permissions.

### 7. Offline-First Desktop Application
- Built with Electron.
- Supports local operation without internet connectivity.
- Synchronizes data with the cloud when connectivity is available.

## User Roles

| Role | Permissions |
|---|---|
| Admin | Manage pharmacy operations and access administrative features |
| Seller | Record sales and view analytics |

## Technology Stack

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- MongoDB Atlas

**Desktop**
- Electron

**Development Tools**
- Git
- GitHub
- Visual Studio Code
- Postman

## System Architecture

The application follows a full-stack architecture:

1. React.js provides the user interface.
2. Node.js and Express.js handle backend operations and APIs.
3. MongoDB stores application data.
4. Electron packages the application as a desktop application.
5. Local database operation supports offline usage.
6. Cloud synchronization supports access to synchronized data when online.

## Project Structure

```text
pharmacy/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   └── ...
│
├── desktop/
├── public/
├── package.json
└── README.md
```

*Note: Adjust the directory structure above to match the actual repository.*

## Installation and Development

### Prerequisites
- Node.js
- npm
- MongoDB

### 1. Clone the repository

```bash
git clone https://github.com/abirhammuch/pharmacy.git
cd pharmacy
```

### 2. Install dependencies

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create the required `.env` files using the environment variable names expected by the backend and frontend configuration.

Do not commit database credentials, API secrets, or other sensitive information.

### 4. Run the application

Start the backend using its configured development script:

```bash
npm run dev
```

Start the frontend from the project root:

```bash
npm run dev
```

Refer to the project package scripts for the exact desktop development and production build commands.

## Screenshots and Demonstration

This is a private business application developed for Wereb Pharmacy.

Screenshots and a demonstration using dummy data can be provided upon request.

## Developer

**Abirham Muche**

Junior Software Developer | Full-Stack Web Developer

- Portfolio: https://abirhamportfolio.vercel.app/
- GitHub: https://github.com/abirhammuch
- LinkedIn: https://linkedin.com/in/abirham-muche-4aa7a6320

## Project Status

Developed as a practical pharmacy management solution with offline-first desktop functionality and cloud synchronization.

---

**Note:** This project is intended for a specific pharmacy and is not a publicly accessible application.
