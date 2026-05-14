# task-flow!

hi! this is my simple task manager project. it lets you add, edit, delete and check off tasks. it even shows when you created them and if they are overdue!

## tech stack used
- **frontend:** React and plain CSS (no heavy frameworks)
- **backend:** Node.js with Express
- **database:** MongoDB (using Mongoose)

## prerequisites
you will need a few things installed on your computer before running this:
- **Node.js** (i used a recent version, comes with npm)
- **MongoDB** (needs to be installed and running on your local machine)

## step-by-step local setup instructions

first, download or clone this repository to your computer.

### 1. setup the backend
1. open a terminal and go into the backend folder:
   ```bash
   cd backend
   ```
2. install all the node packages:
   ```bash
   npm install
   ```
3. copy the example env file to create your real one:
   ```bash
   cp .env.example .env
   ```
   *(never commit the real .env file!)*

### 2. database initialisation
you don't need a special script to seed the database. just make sure your local mongodb is running (usually on port 27017). the first time you add a task in the app, the database and collection will be created automatically by mongoose!

### 3. run the backend
while still inside the `backend` folder, run:
```bash
npm run dev
```
(it should say connected to mongodb and running on port 5002).

### 4. run the frontend
1. open a NEW terminal window (keep the backend running).
2. go into the frontend folder:
   ```bash
   cd frontend
   ```
3. install packages here too:
   ```bash
   npm install
   ```
4. start the frontend app:
   ```bash
   npm start
   ```

your browser should automatically open `http://localhost:3000` and the app is ready to use!
