# Tasks REST API - Node.js, Express and PostgreSQL

A complete CRUD REST API built in the Simplified Dev Code Camp video
"Stop Storing Data in Arrays - Build a Real REST API With Node.js,
Express and PostgreSQL".

## What it shows

- Express routing with a separate router file
- A shared PostgreSQL connection pool (pg)
- Validation in one place, used by create and update
- Parameterised queries ($1, $2) - no SQL injection
- Honest status codes: 201, 204, 400, 404, 500
- Central error handling with clean JSON errors
- Data that survives a server restart, because it lives in PostgreSQL

## Run it

1. Install PostgreSQL and create a database: `createdb tasksdb`
2. Copy `.env.example` values into your environment:
   `export DATABASE_URL=postgres://postgres:postgres@localhost:5432/tasksdb`
3. `npm install`
4. `node src/migrate.js` - creates the tasks table
5. `npm start` - API on http://localhost:3000

## Try it

- `curl localhost:3000/health`
- `curl -X POST localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Learn Express\"}"`
- `curl localhost:3000/tasks`
- `curl -X PATCH localhost:3000/tasks/1 -H "Content-Type: application/json" -d "{\"done\":true}"`
- `curl -X DELETE localhost:3000/tasks/1`

## Routes

| Method | Route       | Meaning                  |
|--------|-------------|--------------------------|
| GET    | /health     | API is alive             |
| GET    | /tasks      | List tasks, newest first |
| GET    | /tasks/:id  | One task                 |
| POST   | /tasks      | Create a task (201)      |
| PATCH  | /tasks/:id  | Update title and/or done |
| DELETE | /tasks/:id  | Delete a task (204)      |
