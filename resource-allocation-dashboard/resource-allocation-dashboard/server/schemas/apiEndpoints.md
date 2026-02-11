# Resource Allocation Dashboard - API Endpoints

## Base URL
```
/api/v1
```

## Resources Endpoints

### GET /resources
- **Description**: Get all resources
- **Query Params**: `department`, `role`, `status`, `limit`, `offset`
- **Response**: Array of resource objects

### GET /resources/:id
- **Description**: Get a specific resource
- **Response**: Resource object

### POST /resources
- **Description**: Create a new resource
- **Body**: Resource object
- **Response**: Created resource with ID

### PUT /resources/:id
- **Description**: Update a resource
- **Body**: Partial resource object
- **Response**: Updated resource

### DELETE /resources/:id
- **Description**: Delete a resource
- **Response**: Success message

---

## Projects Endpoints

### GET /projects
- **Description**: Get all projects
- **Query Params**: `status`, `department`, `manager`, `limit`, `offset`
- **Response**: Array of project objects

### GET /projects/:id
- **Description**: Get a specific project
- **Response**: Project object with allocations

### POST /projects
- **Description**: Create a new project
- **Body**: Project object
- **Response**: Created project with ID

### PUT /projects/:id
- **Description**: Update a project
- **Body**: Partial project object
- **Response**: Updated project

### DELETE /projects/:id
- **Description**: Delete a project
- **Response**: Success message

---

## Allocations Endpoints

### GET /allocations
- **Description**: Get all allocations
- **Query Params**: `resourceId`, `projectId`, `status`, `dateRange`, `limit`, `offset`
- **Response**: Array of allocation objects

### GET /allocations/:id
- **Description**: Get a specific allocation
- **Response**: Allocation object

### POST /allocations
- **Description**: Create a new allocation
- **Body**: Allocation object
- **Response**: Created allocation with ID

### PUT /allocations/:id
- **Description**: Update an allocation
- **Body**: Partial allocation object
- **Response**: Updated allocation

### DELETE /allocations/:id
- **Description**: Delete an allocation
- **Response**: Success message

### PATCH /allocations/:id/approve
- **Description**: Approve an allocation
- **Body**: { approvalStatus: 'Approved' }
- **Response**: Updated allocation

---

## Work Categories Endpoints

### GET /categories
- **Description**: Get all work categories
- **Response**: Array of category objects

### POST /categories
- **Description**: Create a new work category
- **Body**: Category object
- **Response**: Created category with ID

---

## Teams Endpoints

### GET /teams
- **Description**: Get all teams
- **Query Params**: `department`, `limit`, `offset`
- **Response**: Array of team objects

### GET /teams/:id
- **Description**: Get a specific team with members
- **Response**: Team object with populated resources

### POST /teams
- **Description**: Create a new team
- **Body**: Team object
- **Response**: Created team with ID

### PUT /teams/:id
- **Description**: Update a team
- **Body**: Partial team object
- **Response**: Updated team

---

## Sprints Endpoints

### GET /projects/:projectId/sprints
- **Description**: Get all sprints for a project
- **Response**: Array of sprint objects

### POST /projects/:projectId/sprints
- **Description**: Create a new sprint
- **Body**: Sprint object
- **Response**: Created sprint with ID

---

## Epics Endpoints

### GET /projects/:projectId/epics
- **Description**: Get all epics for a project
- **Response**: Array of epic objects

### POST /projects/:projectId/epics
- **Description**: Create a new epic
- **Body**: Epic object
- **Response**: Created epic with ID

---

## Dashboard Metrics Endpoints

### GET /metrics/resource-utilization
- **Description**: Get resource utilization metrics
- **Query Params**: `department`, `dateRange`
- **Response**: Metrics object

### GET /metrics/project-health
- **Description**: Get project health metrics
- **Query Params**: `projectId`, `dateRange`
- **Response**: Metrics object

### GET /metrics/budget-tracking
- **Description**: Get budget tracking metrics
- **Query Params**: `department`, `dateRange`
- **Response**: Metrics object

### GET /metrics/dashboard
- **Description**: Get all dashboard metrics
- **Query Params**: `dateRange`
- **Response**: All metrics consolidated

---

## Audit Log Endpoints

### GET /audit-logs
- **Description**: Get audit logs
- **Query Params**: `entityType`, `entityId`, `action`, `userId`, `limit`, `offset`
- **Response**: Array of audit log entries

---

## Authentication & Authorization

All endpoints require:
- **Header**: `Authorization: Bearer <token>`
- **Roles**: Admin, Manager, Employee

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request data",
  "details": "Field 'email' is required"
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required",
  "message": "Invalid or missing token"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied",
  "message": "You don't have permission to perform this action"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found",
  "id": "123"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "message": "Something went wrong"
}
```
