# API Testing & Integration Guide

## Setup & Running the Backend

### Prerequisites
- Node.js (v14+)
- PostgreSQL database
- npm or yarn

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment
Create `.env` file in backend directory:
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgres://user:password@localhost:5432/resource_allocation
SEED_DB=true
```

### Step 3: Start the Backend Server
```bash
npm start
```

Expected output:
```
Server is running on port 5000
Database connection established successfully.
Database synchronized.
Database seeded successfully with sample data!
```

### Step 4: Verify API is Running
Open in browser or Postman:
```
GET http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "API OK",
  "timestamp": "2025-02-09T10:00:00.000Z"
}
```

## API Testing with Postman

### Import Collection
1. Open Postman
2. Click **File** → **Import**
3. Select `postman-collection.json`
4. Set `baseUrl` variable to `http://localhost:5000`

### Running the Tests

#### Test 1: Health Check
```
GET /api/health
```
**Expected Status**: 200
**Expected Response**: API health status

#### Test 2: Get All Categories
```
GET /api/categories
```
**Expected Status**: 200
**Expected Response**: 5 work categories (Roadmap, Technical Debt, Bug Fixes, Security, Infrastructure)

#### Test 3: Get All Projects
```
GET /api/projects
```
**Expected Status**: 200
**Expected Response**: 3 projects (Enterprise Platform, Mobile App, Cloud Migration)

#### Test 4: Get Project Details
```
GET /api/projects/:projectId
```
Substitute a real project ID from the previous response.
**Expected Status**: 200
**Expected Response**: Project with associated teams and allocations

#### Test 5: Get All Engineers
```
GET /api/engineers
```
**Expected Status**: 200
**Expected Response**: 6 engineers with various roles and locations

#### Test 6: Get All Teams
```
GET /api/teams
```
**Expected Status**: 200
**Expected Response**: 3 teams (Frontend, Backend, DevOps)

#### Test 7: Get All Allocations
```
GET /api/allocations
```
**Expected Status**: 200
**Expected Response**: 11 resource allocations with full details

#### Test 8: Get Dashboard Summary
```
GET /api/allocations/dashboard/summary
```
**Expected Status**: 200
**Expected Response**: Aggregated metrics for the dashboard

#### Test 9: Create New Allocation
```
POST /api/allocations
```
**Request Body**:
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
  "notes": "Test allocation"
}
```
**Expected Status**: 201
**Expected Response**: Created allocation with ID

#### Test 10: Update Allocation
```
PUT /api/allocations/:allocationId
```
**Request Body**:
```json
{
  "fte_allocated": 0.7,
  "hours_allocated": 112,
  "allocation_percentage": 70
}
```
**Expected Status**: 200
**Expected Response**: Updated allocation

## Frontend Integration Testing

### Step 1: Start Frontend Development Server
```bash
cd resource-allocation-dashboard
npm start
```

Frontend will open at `http://localhost:3000`

### Step 2: Verify API Connection
1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Navigate to different views in the dashboard
4. You should see API calls to `http://localhost:5000/api/*`

### Step 3: Check Console for Errors
- Verify no 404 or CORS errors
- Check that data is loading correctly

### Step 4: Verify UI Updates
- Resource Allocation view should show real data
- Metrics cards should display actual numbers
- Charts should render with real data

## Sample Data Overview

### Work Categories (5 total)
| Name | Color | Description |
|------|-------|-------------|
| Roadmap | `bg-indigo-600` | Strategic roadmap features |
| Technical Debt | `bg-purple-500` | Code refactoring and cleanup |
| Bug Fixes | `bg-amber-500` | Issue resolution |
| Security & Compliance | `bg-teal-500` | Security improvements |
| Infrastructure | `bg-green-500` | DevOps and infrastructure |

### Projects (3 total)
| Name | Status | Budget | Duration |
|------|--------|--------|----------|
| Enterprise Platform | Active | $500,000 | Jan 2024 - Dec 2025 |
| Mobile App | Active | $350,000 | Mar 2024 - Oct 2025 |
| Cloud Migration | Active | $600,000 | Jun 2024 - Aug 2025 |

### Teams (3 total)
- **Frontend Team** → Enterprise Platform
- **Backend Team** → Enterprise Platform
- **DevOps Team** → Cloud Migration

### Engineers (6 total)
- Alice Johnson (Senior, Frontend)
- Bob Smith (Mid-level, Frontend)
- Carol White (Lead, Backend)
- David Brown (Senior, Backend)
- Emma Garcia (Principal, DevOps)
- Frank Martinez (Mid-level, DevOps)

### Allocations (11 total for Feb 2025)
Sample allocation data showing how engineers are distributed across work categories:
- Alice: 70% Roadmap, 30% Tech Debt
- Bob: 80% Roadmap, 20% Bug Fixes
- Carol: 60% Roadmap, 40% Tech Debt
- David: 75% Roadmap, 25% Security
- Emma: 75% Infrastructure
- Frank: 90% Infrastructure, 10% Bug Fixes

## Typical User Workflows

### Workflow 1: View Dashboard
1. Frontend calls `GET /api/allocations/dashboard/summary`
2. API aggregates all allocations and returns summary metrics
3. Dashboard displays charts and metrics

### Workflow 2: View Project Allocations
1. User selects a project
2. Frontend calls `GET /api/allocations?projectId={{projectId}}`
3. API returns all allocations for that project
4. UI displays project-specific allocations

### Workflow 3: Create New Allocation
1. User fills form with engineer, project, category, and hours
2. Frontend calls `POST /api/allocations` with data
3. API validates and stores allocation
4. Response includes new allocation ID
5. Frontend updates list view

### Workflow 4: Update Engineer Assignment
1. User modifies allocation percentages
2. Frontend calls `PUT /api/allocations/:id`
3. API updates allocation record
4. Response contains updated allocation
5. Frontend refreshes display

## Performance Testing

### Test Concurrent Requests
Use Postman's **Runner** to execute multiple requests:
1. Open the collection
2. Click the arrow next to collection name
3. Select **Run**
4. Configure iterations and delays
5. Click **Start Test Run**

### Monitor Response Times
In Postman:
- Response time shown in ms
- Typically < 100ms for database queries
- Check Network tab in browser DevTools

### Load Testing (Optional)
For production, use tools like:
- Apache JMeter
- Locust
- k6

## Troubleshooting

### Issue: CORS Error
**Solution**: 
- Backend has CORS enabled in `server.js`
- Check frontend baseUrl is correct

### Issue: "Address already in use"
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Issue: "Cannot POST /api/allocations"
**Solution**:
- Ensure POST route is defined in `routes/allocationRoutes.js`
- Check request headers include `Content-Type: application/json`

### Issue: Database Connection Failed
**Check**:
- PostgreSQL is running
- DATABASE_URL is correct
- Credentials are valid
- Database exists

### Issue: Seeded Data Not Appearing
**Solution**:
- Set `SEED_DB=true` in `.env`
- Delete existing data and restart: `npm start`
- Check `dataSeed.js` for errors in console

## API Rate Limiting (Future)

To add rate limiting, implement in backend:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

## Authentication (Future)

To add authentication:
1. Create auth middleware
2. Generate JWT tokens on login
3. Require JWT in Authorization header
4. Validate token in protected routes

## Next Steps

1. ✅ Backend API is running with sample data
2. ✅ Postman collection is enabled for testing
3. ✅ Frontend fetches real API data
4. Next: Deploy to production
5. Next: Add authentication and authorization
6. Next: Implement caching for performance
7. Next: Add comprehensive error handling
