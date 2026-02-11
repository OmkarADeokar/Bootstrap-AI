# Resource Allocation Dashboard - Backend

## Overview
Backend server for the Resource Allocation Dashboard, providing APIs for managing resources, projects, allocations, and related entities for the DevAlign platform by Deloitte AI.

## Project Structure

```
server/
├── models/
│   └── Database.js          # Database schema definitions
├── schemas/
│   ├── resourceSchema.js    # Core data schema definitions
│   ├── apiEndpoints.md      # Complete API endpoint documentation
│   └── sampleData.json      # Sample/seed data for development
└── README.md
```

## Data Schema

### Core Entities

#### 1. **Resource**
Represents an employee or team member
- Personal information (name, email, department)
- Role and seniority level
- Skills and competencies
- Cost per hour
- Active/inactive status
- Reporting manager relationship

#### 2. **Project**
Represents a business project
- Basic info (name, description, status)
- Timeline (start/end dates)
- Budget tracking
- Priority level
- Project manager and business owner
- Department assignment

#### 3. **Allocation**
Core entity linking resources to projects
- Resource reference
- Project reference
- Work category
- Allocation percentage (0-100%)
- Timeline
- Hours and cost per week
- Approval workflow (Pending/Approved/Rejected)
- Status tracking

#### 4. **Work Category**
Classification of work types
- Development
- Testing
- Documentation
- Meetings
- Support

#### 5. **Team**
Grouping of resources for a project
- Multiple resources per team
- Multiple projects per team
- Team lead designation
- Department assignment

#### 6. **Sprint**
Time-boxed development iteration
- Associated project
- Timeline
- Status (Planning/Active/Completed/Cancelled)
- Sprint goal

#### 7. **Epic**
Large work unit within a project
- Project association
- Status and priority
- Estimated and actual hours
- Related to sprints

#### 8. **Dashboard Metrics**
Pre-calculated metrics for executive views
- Resource utilization
- Project health
- Budget tracking
- Dimension support (by department, project, time range)

#### 9. **Audit Log**
Activity tracking for compliance
- Entity changes
- User who made changes
- Timestamp
- IP address and user agent

## API Endpoints

### Resource Management
- `GET /api/v1/resources` - List all resources
- `GET /api/v1/resources/:id` - Get resource details
- `POST /api/v1/resources` - Create resource
- `PUT /api/v1/resources/:id` - Update resource
- `DELETE /api/v1/resources/:id` - Delete resource

### Project Management
- `GET /api/v1/projects` - List all projects
- `GET /api/v1/projects/:id` - Get project details
- `POST /api/v1/projects` - Create project
- `PUT /api/v1/projects/:id` - Update project
- `DELETE /api/v1/projects/:id` - Delete project

### Allocation Management
- `GET /api/v1/allocations` - List all allocations
- `POST /api/v1/allocations` - Create allocation
- `PUT /api/v1/allocations/:id` - Update allocation
- `PATCH /api/v1/allocations/:id/approve` - Approve allocation
- `DELETE /api/v1/allocations/:id` - Delete allocation

### Dashboard & Analytics
- `GET /api/v1/metrics/resource-utilization` - Resource utilization metrics
- `GET /api/v1/metrics/project-health` - Project health metrics
- `GET /api/v1/metrics/budget-tracking` - Budget tracking metrics
- `GET /api/v1/metrics/dashboard` - All dashboard metrics

### Audit & Compliance
- `GET /api/v1/audit-logs` - Retrieve audit logs

For detailed endpoint documentation, see [apiEndpoints.md](./schemas/apiEndpoints.md)

## Key Relationships

```
Resource (1) ──→ (Many) Allocation ←─── (1) Project
    │                                          │
    ├─→ Team ←──────────────────────────────┤
    │
    └─→ Audit Log
```

## Data Flow

1. **Resource Creation**: Add employees to the system
2. **Project Creation**: Create new projects
3. **Allocation Creation**: Assign resources to projects with work categories
4. **Approval Workflow**: Managers approve allocations
5. **Metric Calculation**: System calculates utilization and budget metrics
6. **Audit Trail**: All changes logged for compliance

## Sample Data

Sample data is provided in [sampleData.json](./schemas/sampleData.json) for development and testing purposes.

## Requirements

### Technology Stack
- Node.js 16+
- MongoDB or PostgreSQL (depending on implementation)
- Mongoose or TypeORM for ORM
- Express.js for REST API
- JWT for authentication

### Environment Variables
```
DATABASE_URL=mongodb://localhost:27017/resource-allocation
JWT_SECRET=your_secret_key_here
API_PORT=5000
NODE_ENV=development
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Initialize database:
   ```bash
   npm run db:seed
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## Implementation Notes

### Security
- Implement JWT-based authentication
- Role-based access control (RBAC)
- Input validation on all endpoints
- SQL injection prevention
- CORS configuration

### Performance
- Database indexing on frequently queried fields
- Caching strategy for metrics
- Pagination for list endpoints
- Efficient JOIN queries

### Compliance
- Comprehensive audit logging
- Data retention policies
- Access control logs
- Change tracking

## Future Enhancements

- Resource forecasting
- Allocation conflict detection
- AI-powered resource recommendations
- Advanced reporting and exports
- Integration with external HR systems
