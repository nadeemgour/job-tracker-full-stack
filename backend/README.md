# Job Tracker – Backend

## 1. Project Overview

Job Tracker is a full-stack application that helps users manage and track their job applications.

Users will be able to add job applications, update their status, track interviews and view application statistics.

### Backend Technology Stack

- Node.js – JavaScript runtime
- Express.js – Backend framework
- MySQL – Relational database
- Sequelize – ORM
- Sequelize CLI – Database migrations and seeders
- JWT – Authentication
- REST APIs – Communication between frontend and backend

**Future learning:** MongoDB and PostgreSQL will be explored separately after completing the MySQL backend.

---

## 2. Project Setup

### Step 1: Create project directory

```bash
mkdir job-tracker
cd job-tracker

mkdir backend
cd backend
```

### Step 2: Initialize Node.js

```bash
npm init -y
```

This command creates `package.json`, which manages project information, dependencies and scripts.

### Step 3: Install dependencies

Install production dependencies:

```bash
npm install express dotenv cors
```

Install development dependencies:

```bash
npm install --save-dev nodemon
```

### Step 4: Configure package.json

Add the following scripts:

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

- `npm start` – Runs the application.
- `npm run dev` – Runs the application using Nodemon.

---

## 3. Initial Folder Structure

```text
backend/
│
├── src/
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   ├── factories/
│   │   └── seeders/
│   │
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   │
│   └── app.js
│
├── .sequelizerc
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## 4. Express Configuration

### Install packages

```bash
npm install express dotenv cors
```

### Create src/app.js

Responsibilities:

- Initialize Express.
- Configure CORS.
- Configure JSON request parsing.
- Configure URL-encoded request parsing.
- Register API routes.

### Create server.js

Responsibilities:

- Load environment variables.
- Import Express application.
- Connect to MySQL.
- Start the HTTP server.

### Create .env

```env
PORT=5000
APP_NAME=Job Tracker
```

### Start the server

```bash
npm run dev
```

### Health Check API

**Method:** GET

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
    "success": true,
    "message": "Job Tracker API is running successfully"
}
```

Status: Completed.

---

## 5. MySQL and Sequelize Configuration

### Install packages

```bash
npm install sequelize mysql2
```

Install Sequelize CLI:

```bash
npm install --save-dev sequelize-cli
```

### Configure .sequelizerc

This file tells Sequelize CLI where to find configuration, models, migrations and seeders.

```javascript
const path = require('path');

module.exports = {
    config: path.resolve('src/config', 'database.js'),
    'models-path': path.resolve('src/models'),
    'seeders-path': path.resolve('src/database/seeders'),
    'migrations-path': path.resolve('src/database/migrations')
};
```

### Create src/config/database.js

This file contains environment-specific database configurations.

It exports configuration objects for:

- development
- test
- production

### Create src/config/sequelize.js

This file creates and exports the Sequelize instance used by the application.

### Configure .env

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=job_tracker
DB_USER=root
DB_PASSWORD=your_mysql_password
NODE_ENV=development
```

### Create database

```bash
npx sequelize-cli db:create
```

Status: Completed.

---

## 6. Database Development Rules

We will follow these rules throughout development:

1. Never create database tables manually.
2. Every table must have a migration file.
3. Every database model must be defined separately.
4. Use factories to generate dummy data.
5. Use seeders to insert dummy data.
6. Use migrations to modify existing table structures.
7. Implement rollback functionality using migration `down()` methods.
8. Never use `sequelize.sync({ alter: true })` for schema management.

### Database workflow

1. Generate migration.
2. Define table structure.
3. Run migration.
4. Create Sequelize model.
5. Create factory.
6. Create seeder.
7. Run seeder.
8. Verify database records.

---

## 7. Useful Development Commands

### Start application

```bash
npm run dev
```

### Start application in production mode

```bash
npm start
```

### Generate migration

```bash
npx sequelize-cli migration:generate --name create-users-table
```

### Run migrations

```bash
npx sequelize-cli db:migrate
```

### Rollback last migration

```bash
npx sequelize-cli db:migrate:undo
```

### Rollback all migrations

```bash
npx sequelize-cli db:migrate:undo:all
```

### Generate seeder

```bash
npx sequelize-cli seed:generate --name demo-users
```

### Run seeders

```bash
npx sequelize-cli db:seed:all
```

### Undo last seeder

```bash
npx sequelize-cli db:seed:undo
```

---

## 8. Development Roadmap

| Phase | Task | Status |
|---|---|---|
| 1 | Node.js initialization | Completed |
| 2 | Express server setup | Completed |
| 3 | Health check API | Completed |
| 4 | MySQL installation and setup | Completed |
| 5 | Sequelize configuration | Completed |
| 6 | Database creation | Completed |
| 7 | Users migration | Pending |
| 8 | User model | Pending |
| 9 | Factories and seeders | Pending |
| 10 | JWT authentication | Pending |
| 11 | Job CRUD APIs | Pending |
| 12 | Validation and error handling | Pending |
| 13 | API testing with Postman | Pending |
| 14 | MongoDB learning and integration | Future |
| 15 | PostgreSQL learning and integration | Future |
| 16 | React frontend integration | Future |

---

## 9. Git Ignore Configuration

Create `.gitignore`:

```gitignore
node_modules/
.env
```

Never commit database passwords, JWT secrets or other sensitive environment variables.

---

## 10. Important Development Principles

- Follow MVC architecture.
- Keep controllers clean.
- Put business logic inside services.
- Use reusable middlewares.
- Use environment variables for configuration.
- Use database migrations for schema management.
- Follow REST API conventions.
- Handle errors consistently.
- Write maintainable and reusable code.

**Project Goal:** Build a complete backend first, test every API using Postman, and integrate the backend with React only after backend development is complete.