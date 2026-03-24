# Task Manager API

> A RESTful API for managing tasks with Node.js and Express

This project demonstrates core backend engineering concepts including routing, middleware, validation, error handling, and in-memory data persistence.

---

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Features](#features)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [Architecture](#architecture)
- [Running Tests](#running-tests)

---

## Quick Start

### Prerequisites
- **Node.js** ≥ 18.0.0
- **npm** ≥ 8.0.0

### Installation & Run
```bash
git clone <repository-url>
cd task-manager-api-RAJPUTDEE
npm install
node app.js
```

Server runs on `http://localhost:3000`

---

## ✨ Features

- ✅ **Full CRUD Operations** - Create, read, update, and delete tasks
- ✅ **Task Filtering** - Filter tasks by completion status and title
- ✅ **Input Validation** - Robust validation with detailed error messages
- ✅ **Error Handling** - Proper HTTP status codes and error responses
- ✅ **Request Logging** - Automatic logging of all HTTP requests with response times
- ✅ **In-Memory Storage** - Fast data persistence with JSON file initialization
- ✅ **Search Capability** - Find tasks by partial title match

---

## 📁 Project Structure

```
task-manager-api-RAJPUTDEE/
├── app.js                          # Main application entry point
├── package.json                    # Project dependencies
├── task.json                       # Initial tasks data
├── README.md                       # Documentation
├── src/
│   ├── controllers/
│   │   └── tasksController.js     # Request handlers for task operations
│   ├── models/
│   │   └── tasksModel.js          # In-memory data model and logic
│   ├── routes/
│   │   └── tasksRoutes.js         # API route definitions
│   ├── middleware/
│   │   ├── logger.js              # HTTP request logging middleware
│   │   └── errorHandler.js        # Error handling middleware
│   ├── utils/
│   │   └── validation.js          # Input validation utilities
│   └── init/
│       └── dataInit.js            # Load initial data from JSON
└── test/
    └── server.test.js             # Test suite with all test cases
```

---

## 🔌 API Endpoints

| # | Method | Endpoint | Description |
|---|--------|----------|-------------|
| 1 | POST | `/tasks` | Create a new task |
| 2 | GET | `/tasks` | Get all tasks (with optional filters) |
| 3 | GET | `/tasks/:id` | Get a specific task by ID |
| 4 | PUT | `/tasks/:id` | Update a task |
| 5 | DELETE | `/tasks/:id` | Delete a task |

### Endpoint Details

**1. Create Task (POST /tasks)**
```json
Request:
{
  "title": "Learn Node.js",
  "description": "Complete Node.js fundamentals",
  "completed": false
}

Response: 201 Created
{
  "id": 1,
  "title": "Learn Node.js",
  "description": "Complete Node.js fundamentals",
  "completed": false
}
```

**2. Get All Tasks (GET /tasks)**
```
GET /tasks                    # All tasks
GET /tasks?completed=true     # Only completed tasks
GET /tasks?title=setup        # Search by title (partial match)
```

**3. Get Single Task (GET /tasks/:id)**
```
GET /tasks/1                  # Get task with ID 1
Response: 200 OK with task object
```

**4. Update Task (PUT /tasks/:id)**
```json
Request:
{
  "title": "Updated title",
  "completed": true
}

Response: 200 OK
{
  "id": 1,
  "title": "Updated title",
  "description": "Complete Node.js fundamentals",
  "completed": true
}
```

**5. Delete Task (DELETE /tasks/:id)**
```
DELETE /tasks/1
Response: 200 OK with deleted task object
```

---

## 💡 Usage Examples

### Using cURL

```bash
# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Master Express.js","completed":false}'

# Get all tasks
curl http://localhost:3000/tasks

# Get completed tasks
curl "http://localhost:3000/tasks?completed=true"

# Get a specific task
curl http://localhost:3000/tasks/1

# Update a task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1
```

### Using JavaScript (Fetch API)

```javascript
// Create a task
const response = await fetch('http://localhost:3000/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Learn Node.js',
    description: 'Complete Node.js course',
    completed: false
  })
});
const task = await response.json();
console.log(task);

// Get all tasks
const tasks = await fetch('http://localhost:3000/tasks').then(r => r.json());
console.log(tasks);

// Update a task
const updated = await fetch('http://localhost:3000/tasks/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ completed: true })
}).then(r => r.json());
console.log(updated);
```

---

## 🏗️ Architecture

### Design Patterns

**MVC Pattern:**
- **Models** (`tasksModel.js`) - In-memory task data management
- **Controllers** (`tasksController.js`) - Request handling and business logic
- **Routes** (`tasksRoutes.js`) - API endpoint definitions

**Middleware Architecture:**
- **Logger Middleware** - Logs all HTTP requests with method, URL, status code, and response time
- **Error Handler** - Centralized error management with appropriate status codes
- **JSON Parser** - Built-in Express middleware for parsing request bodies

### Request Flow

```
Request → Logger Middleware → Route Handler → Controller 
    → Validation → Model → Response
                      ↓
              Error Handler (if error)
```

### Key Components

| Component | Purpose |
|-----------|---------|
| **Express Server** | HTTP server running on port 3000 |
| **In-Memory Store** | Task data stored in RAM, loaded from `task.json` at startup |
| **Request Logger** | Logs timestamp, method, URL, status code, and response duration |
| **Error Handler** | Catches errors and returns proper HTTP status codes |
| **Validation Engine** | Validates task data before persistence |

### Validation Rules

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| **title** | String | ✓ Yes | Non-empty, cannot be blank |
| **description** | String | ✓ Yes | Non-empty, cannot be blank |
| **completed** | Boolean | ✗ No | Optional, defaults to `false` |

**Valid Request Example:**
```json
{
  "title": "Learn REST APIs",
  "description": "Complete REST API course",
  "completed": false
}
```

**Invalid Request Example:**
```json
{
  "title": "",
  "description": "Empty title"
}
```
↳ Returns `400 Bad Request` with validation error

### Error Handling

| Status Code | Meaning | When |
|-------------|---------|------|
| `201` | Created | Task successfully created |
| `200` | OK | Task retrieved, updated, or deleted successfully |
| `400` | Bad Request | Validation failed - missing or invalid fields |
| `404` | Not Found | Task ID doesn't exist or endpoint not found |
| `500` | Server Error | Unexpected server error occurred |

---

## 🧪 Running Tests

```bash
npm test
```

The test suite validates:
- ✓ Task creation with proper validation
- ✓ Retrieving all tasks and individual tasks
- ✓ Filtering by completion status and title
- ✓ Task updates with validation
- ✓ Task deletion
- ✓ Error handling and HTTP status codes
- ✓ Proper response formats

---

## 📚 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| **express** | ^4.18.2 | Web framework for routing and middleware |
| **tap** | ^18.6.1 | Testing framework |
| **supertest** | ^6.3.4 | HTTP assertion library for API testing |

---

## 📄 License

ISC License

**Node.js Requirement:** ≥ 18.0.0

---

## 👨‍💻 Author & Contributions

**Developer:** [Rajput Deepak Singh](https://github.com/RAJPUTDEE)  
**GitHub:** [@RAJPUTDEE](https://github.com/RAJPUTDEE)

### Contributions
This project was developed as part of the **Airtribe Backend Engineering Launchpad**. The following components were built from scratch:

- ✅ Complete API architecture with MVC pattern
- ✅ RESTful endpoints (CRUD operations)
- ✅ Request validation layer with comprehensive error messages
- ✅ Centralized error handling middleware
- ✅ Request logging middleware with timing
- ✅ In-memory data model with filtering logic
- ✅ Data initialization from JSON
- ✅ Comprehensive test coverage
- ✅ Complete documentation

Feel free to open issues or submit pull requests to improve this project!
