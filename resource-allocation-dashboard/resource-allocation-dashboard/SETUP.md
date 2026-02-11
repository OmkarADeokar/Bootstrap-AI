# Setup Instructions - Resource Allocation Dashboard

## Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

## Installation & Setup

### 1. Install Frontend Dependencies
```bash
cd resource-allocation-dashboard
npm install
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Environment Configuration

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api/v1
```

#### Backend (server/.env)
```env
PORT=5000
NODE_ENV=development
```

## Running the Application

### Terminal 1 - Start Backend Server
```bash
cd server
npm start
# Server will run on http://localhost:5000
```

The backend provides the following endpoints:
- `GET /api/v1/resources` - List all resources
- `GET /api/v1/projects` - List all projects
- `GET /api/v1/allocations` - List all allocations
- `GET /api/v1/categories` - List all work categories
- `GET /api/v1/teams` - List all teams
- `GET /api/v1/metrics/dashboard` - Dashboard metrics
- `GET /api/v1/health` - Health check

### Terminal 2 - Start Frontend Development Server
```bash
npm start
# Application will open on http://localhost:3000
```

## Architecture

### Frontend Structure
- `src/App.jsx` - Main application component with real data integration
- `src/services/api.js` - API client for backend communication
- `src/hooks/useApi.js` - Custom React hooks for data fetching
- `src/components/LoadingSpinner.jsx` - UI components for loading/error states

### Backend Structure
- `server/server.js` - Express.js API server with all endpoints
- `server/schemas/` - Data schema definitions
- `server/models/` - Database model definitions

## Key Features

✅ **Real-time Data Integration**
- Frontend components fetch data from backend API
- Automatic loading and error state handling

✅ **Resource Allocation Tracking**
- Display resources, projects, and allocations
- Dynamic filtering by project

✅ **Dashboard Metrics**
- Calculate utilization metrics
- Threshold monitoring

✅ **Scalable Architecture**
- Easy to replace in-memory database with MongoDB/PostgreSQL
- RESTful API design

## Troubleshooting

### Port Already in Use
If port 5000 is already in use:
```bash
# Change port in server/.env
PORT=5001
```

Then update frontend:
```bash
# Update .env
REACT_APP_API_URL=http://localhost:5001/api/v1
```

### CORS Issues
The backend is configured with CORS enabled on all routes. If you still encounter issues, check that:
1. Backend is running on the correct port
2. Frontend `.env` has the correct API URL

### Data Not Appearing
1. Check browser console for API errors
2. Verify backend server is running: `curl http://localhost:5000/api/v1/health`
3. Check network tab in browser DevTools

## Next Steps

### Database Integration
Replace the in-memory database in `server/server.js` with:
- **MongoDB** with Mongoose ORM
- **PostgreSQL** with TypeORM or Sequelize

### Authentication
Add JWT authentication:
1. Implement login endpoint
2. Generate and validate tokens
3. Add auth middleware

### Production Deployment
- Use process manager (PM2)
- Set up CI/CD pipeline
- Deploy to cloud platform (AWS, Azure, Heroku)

## API Documentation

See [apiEndpoints.md](./server/schemas/apiEndpoints.md) for complete API documentation.

## Support

For issues or questions:
1. Check the console logs
2. Review the API documentation
3. Verify environment variables are set correctly
