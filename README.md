# TaskFlow

A full-stack task manager that lets you add, edit, delete, and check off tasks. It shows creation dates, due dates, priority levels, and explicit task status — and flags overdue items automatically.

## Tech Stack

- **Frontend:** React, plain CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (via Mongoose)
- **Testing:** Jest, Supertest, mongodb-memory-server

## Prerequisites

Make sure the following are installed before running the project:

- **Node.js v18 or higher** (includes npm) — download from [nodejs.org](https://nodejs.org/)
- **MongoDB** — install and run locally (default port 27017), or provide a remote URI in `.env`

You can verify your Node version with:
```bash
node --version
```

## Step-by-Step Local Setup

First, clone or download this repository.

### 1. Set Up the Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` if you need to change the MongoDB URI or port (defaults work for a local MongoDB install).

> **Never commit your real `.env` file!**

### 2. Database Initialisation

No seed script is required. Ensure your local MongoDB is running (usually on port 27017). Mongoose will create the database and collection automatically the first time you add a task.

### 3. Run the Backend

Inside the `backend` folder:

```bash
npm run dev
```

You should see: `Connected to MongoDB` and `Server running on port 5002`.

### 4. Run the Frontend

Open a **new** terminal window (keep the backend running):

```bash
cd frontend
npm install
npm start
```

Your browser should open automatically at `http://localhost:3000`.

## Running the Backend Tests

The backend includes automated unit tests (task creation and validation). To run them:

```bash
cd backend
npm test
```

Jest will spin up an in-memory MongoDB instance, run all tests, and report results — no live database connection needed.

## Bonus Features Implemented

- **Status Filter Bar:** Filter tasks seamlessly by All, Pending, or Completed.
- **Due Dates & Overdue Highlighting:** Due date picker with automated visual indicators for overdue, uncompleted items.
- **Priority Management:** Priority tagging (Low, Medium, High) with automatic priority-weighted ordering.
- **Automated Backend Testing:** Supertest and Jest integration tests covering task creation, empty title validation, and database operations with an in-memory database.

## AI Assistance Disclosure

This project was developed with the assistance of an AI coding tool (Antigravity / Google DeepMind). The AI was used to help scaffold components, suggest fixes for validation logic, and review code for correctness. All code was reviewed and verified by the author.
