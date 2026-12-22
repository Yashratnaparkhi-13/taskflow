# TaskFlow

TaskFlow is a REST API for managing tasks with Express and MongoDB.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and update it if needed:

   ```bash
   cp .env.example src/.env
   ```

3. Start MongoDB locally.

4. Seed and start the API:

   ```bash
   npm run seed
   npm run dev
   ```

## API

- `GET /health` - health check
- `GET /api/tasks` - list tasks; supports `status` and `priority` filters
- `POST /api/tasks` - create a task
- `GET /api/tasks/:id` - get a task
- `PUT /api/tasks/:id` - update a task
- `DELETE /api/tasks/:id` - delete a task

Example:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Ship TaskFlow","status":"todo","priority":"high"}'
```
