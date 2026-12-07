# Task Manager

A full-stack task management app with an Angular frontend and an Express + TypeScript backend backed by MySQL. Users sign in with a JWT and manage tasks from a dashboard and task list.

## Tech stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | Angular 21, Bootstrap 5, Font Awesome, RxJS, jwt-decode, Vitest |
| Backend  | Node.js, Express 5, TypeScript, mysql2, jsonwebtoken, bcryptjs, nodemon |
| Database | MySQL |

## Project structure

```
TaskManager/
├── backend/
│   ├── index.ts                 # Express app entry point (port 3000)
│   └── src/
│       ├── config/              # dotenv loader, MySQL connection pool
│       ├── controller/          # Request handlers
│       ├── middlewares/auth.ts  # JWT verification middleware
│       ├── model/               # TypeScript interfaces
│       ├── routes/              # API route definitions
│       ├── services/            # Database / business logic
│       └── utils/               # Token generation, DB/table initialization
└── frontend/
    └── src/
        ├── app/
        │   ├── components/      # login, layout, dashboard, task-lists, tasks
        │   ├── guards/          # authGuard for protected routes
        │   ├── interceptors/    # auth (attaches JWT) and error interceptors
        │   ├── models/          # child routes for the authenticated layout
        │   └── services/        # API service
        └── environments/        # API base URL per environment
```

## Prerequisites

- Node.js (LTS) and npm
- MySQL server running locally
- Angular CLI (optional; `npx ng` works too)

## Getting started

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASS=your_mysql_password
DB_NAME=taskManager
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=1h
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`. On startup it creates the `taskManager` database and the `users` and `tasks` tables if they don't exist.

> **Note:** No user is created automatically. Add one to the `users` table with a bcrypt-hashed password before logging in. (`utils.ts` contains an `addAdmin` helper you can enable for this.)

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`. The backend's CORS settings allow this origin only.

## API endpoints

All routes except `/login` need an `Authorization: Bearer <token>` header.

| Method | Route         | Description |
|--------|---------------|-------------|
| POST   | `/login`      | Log in with `{ username, password }`; returns a JWT |
| GET    | `/tasks`      | List tasks |
| POST   | `/tasks`      | Create a task |
| GET    | `/tasks/:id`  | Get a task by ID |
| PUT    | `/tasks/:id`  | Update a task |
| DELETE | `/tasks/:id`  | Delete a task |
| GET    | `/settings`   | Get settings |
| POST   | `/settings`   | Add settings |
| PUT    | `/settings/:id`   | Update settings |

## Database schema

**users**: `id`, `name` (unique, used as the login username), `password` (bcrypt hash), `role` (`Admin` | `User`)

**tasks**: `id`, `task_title`, `description`, `story_points`, `priority` (`Low` | `Medium` | `High` | `Critical`), `planned_date`, `due_date`, `status` (`To Do` | `In Progress` | `Done`), `created_at`, `updated_at`

## Frontend routes

| Path               | Page | Protected |
|--------------------|------|-----------|
| `/login`           | Login | No |
| `/layout/dashboard`| Dashboard | Yes |
| `/layout/tasks`    | Task list | Yes |

## Scripts

| Location  | Command         | Description |
|-----------|-----------------|-------------|
| backend   | `npm start`     | Run the API with nodemon |
| backend   | `npm run build` | Compile TypeScript |
| frontend  | `npm start`     | Run the Angular dev server |
| frontend  | `npm run build` | Production build |
| frontend  | `npm test`      | Run unit tests (Vitest) |
