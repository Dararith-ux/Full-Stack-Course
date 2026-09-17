# Task API

A simple Express.js REST API for managing tasks.

## Setup

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

Base URL:

```text
http://localhost:3000
```

## Task Object

```json
{
  "id": 1,
  "title": "Learn Express.js",
  "description": "Complete Express tutorial and build an API",
  "completed": false,
  "priority": "high",
  "createdAt": "2026-09-17T10:00:00.000Z"
}
```

Priority must be one of:

```text
low, medium, high
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api` | Welcome message |
| GET | `/api/health` | Check server health |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Replace/update a task |
| PATCH | `/api/tasks/:id` | Toggle task completed status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/priority/:level` | Get tasks by priority |
| GET | `/api/stats` | Get task statistics |

## Examples

### GET `/api`

Request:

```bash
curl http://localhost:3000/api
```

Response:

```json
{
  "success": true,
  "message": "Welcome to Task API"
}
```

### GET `/api/health`

Request:

```bash
curl http://localhost:3000/api/health
```

Response:

```json
{
  "success": true,
  "message": "Server is healthy!!!!!"
}
```

### GET `/api/tasks`

Request:

```bash
curl http://localhost:3000/api/tasks
```

Response:

```json
{
  "success": true,
  "message": "Task responses",
  "data": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Complete Express tutorial and build an API",
      "completed": false,
      "priority": "high",
      "createdAt": "2026-09-17T10:00:00.000Z"
    }
  ]
}
```

### GET `/api/tasks/:id`

Request:

```bash
curl http://localhost:3000/api/tasks/1
```

Success response:

```json
{
  "success": true,
  "message": "Task 1",
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Complete Express tutorial and build an API",
    "completed": false,
    "priority": "high",
    "createdAt": "2026-09-17T10:00:00.000Z"
  }
}
```

Not found response:

```json
{
  "success": true,
  "message": "Task not found"
}
```

### POST `/api/tasks`

Request:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Create README",
    "description": "Write API documentation",
    "completed": false,
    "priority": "medium"
  }'
```

Success response:

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Complete Express tutorial and build an API",
      "completed": false,
      "priority": "high",
      "createdAt": "2026-09-17T10:00:00.000Z"
    },
    {
      "id": 21,
      "title": "Create README",
      "description": "Write API documentation",
      "completed": false,
      "priority": "medium",
      "createdAt": "2026-09-17T10:05:00.000Z"
    }
  ]
}
```

Validation error response:

```json
{
  "success": false,
  "message": "Title and description are required"
}
```

### PUT `/api/tasks/:id`

Request:

```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Express.js Updated",
    "description": "Practice Express routes and middleware",
    "completed": true,
    "priority": "high"
  }'
```

Success response:

```json
{
  "success": true,
  "message": "Edited task successfully",
  "data": {
    "id": 1,
    "title": "Learn Express.js Updated",
    "description": "Practice Express routes and middleware",
    "completed": true,
    "priority": "high",
    "createdAt": "2026-09-17T10:10:00.000Z"
  }
}
```

Not found response:

```json
{
  "success": false,
  "message": "Task not found"
}
```

### PATCH `/api/tasks/:id`

Toggles the task's `completed` value.

Request:

```bash
curl -X PATCH http://localhost:3000/api/tasks/1
```

Success response:

```json
{
  "success": true,
  "message": "Task status updated successfully",
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Complete Express tutorial and build an API",
    "completed": true,
    "priority": "high",
    "createdAt": "2026-09-17T10:00:00.000Z"
  }
}
```

### DELETE `/api/tasks/:id`

Request:

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

Success response:

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": [
    {
      "id": 2,
      "title": "Practice REST APIs",
      "description": "Build multiple API endpoints",
      "completed": true,
      "priority": "medium",
      "createdAt": "2026-09-17T10:00:00.000Z"
    }
  ]
}
```

### GET `/api/tasks/priority/:level`

Request:

```bash
curl http://localhost:3000/api/tasks/priority/high
```

Success response:

```json
{
  "success": true,
  "message": "Filtered task priority: high",
  "data": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Complete Express tutorial and build an API",
      "completed": false,
      "priority": "high",
      "createdAt": "2026-09-17T10:00:00.000Z"
    }
  ]
}
```

Invalid priority response:

```json
{
  "success": false,
  "message": "Priority must be low, medium or high"
}
```

### GET `/api/stats`

Request:

```bash
curl http://localhost:3000/api/stats
```

Response:

```json
{
  "success": true,
  "message": "Task stats",
  "total": 20,
  "completed": 5,
  "pending": 15,
  "byPriority": {
    "low": 3,
    "medium": 7,
    "high": 10
  }
}
```

## Notes

- Data is stored in memory, so changes reset when the server restarts.
- `POST /api/tasks` requires `title` and `description`.
- `priority` defaults to `low` when it is not provided.
- `completed` defaults to `false` when it is not provided.
