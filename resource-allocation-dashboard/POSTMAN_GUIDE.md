# Postman API Testing Guide

## Overview
This guide explains how to import and use the Postman collection for testing the Resource Allocation Dashboard API.

## Setup Instructions

### 1. Import the Collection
1. Open Postman
2. Click **Import** in the top-left corner
3. Select **File** tab
4. Choose `postman-collection.json` from this directory
5. Click **Import**

### 2. Configure Environment Variables
The collection uses variables that you should set:

- **baseUrl**: `http://localhost:5000` (default)
- **projectId**: Get from "Get All Projects" response
- **teamId**: Get from "Get All Teams" response
- **engineerId**: Get from "Get All Engineers" response
- **categoryId**: Get from "Get All Categories" response
- **allocationId**: Get from "Get All Allocations" response

## Quick Start - Full API Flow

### Step 1: Check API Health
```
GET /api/health
```
Ensure the backend is running.

### Step 2: Create Work Categories
```
POST /api/categories
```
Create categories: Roadmap, Technical Debt, Bug Fixes, Security, Infrastructure

**Sample Request:**
```json
{
  "name": "Roadmap",
  "description": "Strategic roadmap features",
  "color": "bg-indigo-600"
}
```

### Step 3: Create a Project
```
POST /api/projects
```
**Sample Request:**
```json
{
  "name": "Enterprise Platform",
  "description": "Main enterprise platform development",
  "status": "active",
  "start_date": "2024-01-01",
  "end_date": "2025-12-31",
  "total_budget": 500000
}
```
Save the **projectId** from the response.

### Step 4: Create Teams
```
POST /api/teams
```
**Sample Request:**
```json
{
  "name": "Frontend Team",
  "project_id": "{{projectId}}",
  "description": "Frontend development team"
}
```
Save the **teamId** from the response.

### Step 5: Create Engineers
```
POST /api/engineers
```
**Sample Request:**
```json
{
  "name": "John Doe",
  "email": "john.doe@company.com",
  "role": "senior_engineer",
  "location": "New York",
  "team_id": "{{teamId}}",
  "hourly_rate": 150.00,
  "fte_percentage": 100
}
```
Save the **engineerId** from the response.

### Step 6: Create Resource Allocations
```
POST /api/allocations
```
**Sample Request:**
```json
{
  "project_id": "{{projectId}}",
  "team_id": "{{teamId}}",
  "engineer_id": "{{engineerId}}",
  "work_category_id": "{{categoryId}}",
  "allocation_date": "2025-02-01",
  "fte_allocated": 0.5,
  "hours_allocated": 80,
  "allocation_percentage": 50,
  "notes": "Allocated to roadmap work"
}
```

### Step 7: Get Dashboard Summary
```
GET /api/allocations/dashboard/summary?projectId={{projectId}}
```
View the aggregated allocation data.

## API Endpoints

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Create new project |
| GET | `/api/projects/:id` | Get project details |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

### Engineers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/engineers` | Get all engineers |
| POST | `/api/engineers` | Create new engineer |
| GET | `/api/engineers/:id` | Get engineer details |
| PUT | `/api/engineers/:id` | Update engineer |
| DELETE | `/api/engineers/:id` | Delete engineer |

### Teams
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teams` | Get all teams |
| POST | `/api/teams` | Create new team |
| GET | `/api/teams/:id` | Get team details |
| PUT | `/api/teams/:id` | Update team |
| DELETE | `/api/teams/:id` | Delete team |

### Work Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create new category |
| GET | `/api/categories/:id` | Get category details |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |

### Resource Allocations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/allocations` | Get all allocations |
| POST | `/api/allocations` | Create new allocation |
| GET | `/api/allocations/:id` | Get allocation details |
| PUT | `/api/allocations/:id` | Update allocation |
| DELETE | `/api/allocations/:id` | Delete allocation |
| GET | `/api/allocations/projects/:projectId` | Get allocations by project |
| GET | `/api/allocations/teams/:teamId` | Get allocations by team |
| GET | `/api/allocations/dashboard/summary` | Get dashboard metrics |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check API health |

## Query Parameters

### Allocations Filter
- `projectId`: Filter by project
- `teamId`: Filter by team
- `engineerId`: Filter by engineer
- `workCategoryId`: Filter by work category
- `startDate`: Filter by start date (ISO format)
- `endDate`: Filter by end date (ISO format)

### Engineers Filter
- `teamId`: Filter by team
- `role`: Filter by role (junior_engineer, mid_level_engineer, senior_engineer, lead_engineer, principal_engineer)
- `location`: Filter by location
- `isActive`: Filter by active status (true/false)

### Projects Filter
- `status`: Filter by status (active, inactive, completed, on_hold)
- `search`: Search by name (case-insensitive)

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* resource data */ },
  "message": "Operation successful",
  "count": 10
}
```

### Error Response
```json
{
  "error": "Error message describing what went wrong"
}
```

## Testing Tips

### 1. Use Pre-request Scripts
Set up variables automatically:
In Pre-request Scripts tab, save IDs to variables:
```javascript
var jsonData = pm.response.json();
pm.environment.set("projectId", jsonData.data.id);
```

### 2. Test Response Data
Use Tests tab to validate responses:
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Response is valid", function () {
    pm.response.to.have.jsonBody("success", true);
});
```

### 3. Run Collection
Click the arrow next to the collection name and select **Run**
This will execute all requests in sequence.

## Troubleshooting

### Issue: "Connection refused"
- Ensure backend is running: `npm start` in the backend directory
- Check that the baseUrl is correct (default: http://localhost:5000)

### Issue: "404 Not Found"
- Verify the API route is correct
- Check that the resource ID exists

### Issue: "400 Bad Request"
- Verify required fields are included in the request body
- Check that IDs in variables are set correctly

### Issue: "Database Error"
- Ensure PostgreSQL is running
- Check database connection in `backend/config/database.js`
- Run migrations/seed data: `npm run seed` in backend directory

## Next Steps

1. **Seed Sample Data**: Run the data seed script to populate the database
2. **Test Frontend Integration**: Start the React app and verify it fetches API data
3. **Monitor Performance**: Use Postman's built-in performance metrics
4. **Document API**: Keep this collection exported as the source of truth

## Additional Resources

- [Postman Documentation](https://learning.postman.com/)
- [API Design Best Practices](https://restfulapi.net/)
- [Testing Guidelines](https://www.postman.com/product/api-testing/)
