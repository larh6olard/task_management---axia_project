# Task Manager Backend (Express + MongoDB, ES Modules)

## Endpoints

### Auth

- `POST /api/auth/register` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me` (Bearer token)

### Categories (auth required)

- `GET /api/categories`
- `POST /api/categories` `{ name }`
- `DELETE /api/categories/:id`

### Tasks (auth required)

- `GET /api/tasks?status=&categoryId=&q=&sort=createdAt:desc&due=overdue`
- `POST /api/tasks` `{ title, description?, deadline?, categoryId?, priority? }`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id` `{ title?, description?, deadline|null, status?, categoryId|null, priority? }`
- `DELETE /api/tasks/:id`
- `POST /api/tasks/:id/toggle` // toggles completed/pending

## Quick start

1. `cp .env.example .env` and set values.
2. `npm i`
3. `npm run dev`

