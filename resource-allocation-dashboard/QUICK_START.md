# Quick Start Guide

## 🚀 Get Up & Running in 5 Minutes

### Prerequisites
- Node.js installed
- PostgreSQL running
- Postman (optional, for API testing)

### Step 1: Start Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```

Wait for message:
```
Server is running on port 5000
Database seeded successfully with sample data!
```

### Step 2: Verify Backend is Working
Open in browser or Postman:
```
http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "API OK",
  "timestamp": "2025-02-09T..."
}
```

### Step 3: Start Frontend (Terminal 2)
```bash
cd resource-allocation-dashboard
npm start
```

Browser will open at `http://localhost:3000`

### Step 4: View Dashboard
✅ Dashboard should display with real data from API
✅ Charts should show allocations
✅ Metrics should display engineer counts and hours

---

## 📊 What's in the Sample Data?

### Projects (3)
- Enterprise Platform
- Mobile App
- Cloud Migration

### Engineers (6)
- Alice Johnson (Senior, Frontend)
- Bob Smith (Mid-level, Frontend)
- Carol White (Lead, Backend)
- David Brown (Senior, Backend)
- Emma Garcia (Principal, DevOps)
- Frank Martinez (Mid-level, DevOps)

### Work Categories (5)
- Roadmap (45%)
- Technical Debt (19%)
- Bug Fixes (18%)
- Security & Compliance (10%)
- Infrastructure (8%)

### Allocations (11)
Pre-configured for February 2025 showing realistic distribution

---

## 🧪 Test with Postman

### Import Collection
1. Open Postman
2. **File → Import**
3. Select `postman-collection.json` from repo root
4. Click **Import**

### Run First Request
1. Go to **Projects → Get All Projects**
2. Click **Send**
3. Should see 3 projects in response

### Create New Allocation
1. Go to **Resource Allocations → Create Allocation**
2. Update the `{{projectId}}` and `{{engineerId}}` variables
3. Click **Send**
4. Refresh dashboard in browser to see new data

---

## 📚 API Endpoints (Quick Reference)

```
GET     /api/projects              # List projects
POST    /api/projects              # Create project
GET     /api/engineers             # List engineers
POST    /api/engineers             # Create engineer
GET     /api/teams                 # List teams
POST    /api/teams                 # Create team
GET     /api/categories            # List work categories
POST    /api/categories            # Create category
GET     /api/allocations           # List allocations
POST    /api/allocations           # Create allocation
GET     /api/allocations/dashboard/summary  # Dashboard metrics
```

---

## 🔍 Check Logs

### Backend Console
Look for:
```
✓ Database connection established
✓ Database synchronized
✓ Database seeded successfully with sample data!
```

### Frontend Console (F12 → Console)
Look for:
```
[No errors should appear]
```

Should see API calls in Network tab:
```
GET http://localhost:5000/api/allocations/dashboard/summary
```

---

## 🛠️ Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -ti:5000 | xargs kill -9
npm start
```

### No data appears in dashboard
1. Check backend console for errors
2. Check browser Network tab (F12)
3. Verify API returned data with Postman
4. Clear browser cache and refresh

### CORS errors
- CORS is already enabled in backend
- Check baseUrl in frontend is http://localhost:5000

### Database connection failed
- Verify PostgreSQL is running
- Check `.env` DATABASE_URL
- Verify database exists

---

## 📖 Full Documentation

For detailed information, see:
- **MIGRATION_SUMMARY.md** - What changed and why
- **API_TESTING_GUIDE.md** - Comprehensive testing guide
- **POSTMAN_GUIDE.md** - Postman collection instructions

---

## ✅ Success Checklist

- [ ] Backend running on port 5000
- [ ] `/api/health` returns OK
- [ ] Frontend shows data on dashboard
- [ ] Network tab shows API calls
- [ ] No errors in browser console
- [ ] Postman can create/read/update allocations

---

## 🎯 Common Tasks

### View All Allocations
```bash
# In Postman or browser
GET http://localhost:5000/api/allocations
```

### Create New Engineer
```bash
POST http://localhost:5000/api/engineers
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@company.com",
  "role": "senior_engineer",
  "location": "Boston",
  "hourly_rate": 160
}
```

### Filter Allocations by Project
```bash
GET http://localhost:5000/api/allocations?projectId={{projectId}}
```

### Get Dashboard Summary
```bash
GET http://localhost:5000/api/allocations/dashboard/summary
```

---

## 🚢 Ready for Next Steps?

Once verified working:
1. ✅ Backend API responding
2. ✅ Frontend showing real data
3. ✅ Postman tests passing

You can:
- Start building features
- Add authentication
- Deploy to production
- Add more sample data
- Extend with more endpoints

---

## 📞 Need Help?

1. Check console for error messages
2. Review API_TESTING_GUIDE.md troubleshooting section
3. Verify all prerequisites are installed
4. Check that ports 5000 (backend) and 3000 (frontend) are free

---

**Status**: ✅ Ready to test and use!
