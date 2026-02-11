# Resource Allocation Dashboard - Backend API

Complete backend implementation for the Resource Allocation Dashboard built with Node.js, Express, and Sequelize ORM.

## Features

- RESTful API for resource allocation management
- Support for PostgreSQL/MySQL databases
- Real-time dashboard metrics with filtering
- Threshold monitoring and alerts
- Comprehensive data models and relationships
- Sample data seeding
- Error handling and validation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for database management
- **PostgreSQL** - Primary database (MySQL also supported)
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## Installation

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher) or MySQL (v8 or higher)
- npm or yarn

### Setup Steps

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your database credentials.

3. **Create database**
```bash
createdb resource_allocation_db
```

4. **Start the server**
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics with filters
- `GET /api/dashboard/trends` - Get allocation trends
- `GET /api/dashboard/insights` - Get insights
- `GET /api/dashboard/recommendations` - Get recommendations
- `GET /api/dashboard/threshold-alerts` - Get threshold alerts

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Teams
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create new team

### Engineers
- `GET /api/engineers` - Get all engineers
- `POST /api/engineers` - Create new engineer

### Allocations
- `GET /api/allocations` - Get all allocations
- `POST /api/allocations` - Create new allocation
- `POST /api/allocations/bulk` - Create multiple allocations

### Work Categories
- `GET /api/work-categories` - Get all work categories

### Thresholds
- `GET /api/thresholds/project/:projectId` - Get thresholds by project
- `POST /api/thresholds` - Create new threshold

## License

MIT