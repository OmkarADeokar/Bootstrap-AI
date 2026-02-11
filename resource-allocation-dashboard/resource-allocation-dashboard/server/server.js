/**
 * Resource Allocation Dashboard - Backend Server
 * Express.js server providing REST API for the frontend
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Sample database (in production, use MongoDB/PostgreSQL)
const database = {
  resources: [
    {
      id: 'res_001',
      firstName: 'John',
      lastName: 'Developer',
      email: 'john.developer@company.com',
      department: 'Engineering',
      role: 'Senior Software Engineer',
      seniority: 'Senior',
      skills: ['React', 'Node.js', 'TypeScript', 'SQL'],
      isActive: true,
      startDate: '2020-01-15',
      costPerHour: 85,
      costCenter: 'ENG-001',
      reportingManager: 'res_005'
    },
    {
      id: 'res_002',
      firstName: 'Sarah',
      lastName: 'QA',
      email: 'sarah.qa@company.com',
      department: 'Engineering',
      role: 'QA Engineer',
      seniority: 'Mid',
      skills: ['Test Automation', 'Selenium', 'Python', 'API Testing'],
      isActive: true,
      startDate: '2021-06-01',
      costPerHour: 65,
      costCenter: 'ENG-001',
      reportingManager: 'res_005'
    },
    {
      id: 'res_003',
      firstName: 'Alex',
      lastName: 'Frontend',
      email: 'alex.frontend@company.com',
      department: 'Engineering',
      role: 'Frontend Developer',
      seniority: 'Mid',
      skills: ['React', 'Vue.js', 'CSS', 'JavaScript'],
      isActive: true,
      startDate: '2021-09-01',
      costPerHour: 75,
      costCenter: 'ENG-001',
      reportingManager: 'res_005'
    },
    {
      id: 'res_004',
      firstName: 'Emma',
      lastName: 'DevOps',
      email: 'emma.devops@company.com',
      department: 'Engineering',
      role: 'DevOps Engineer',
      seniority: 'Senior',
      skills: ['Kubernetes', 'Docker', 'AWS', 'CI/CD'],
      isActive: true,
      startDate: '2020-05-15',
      costPerHour: 95,
      costCenter: 'ENG-001',
      reportingManager: 'res_005'
    },
    {
      id: 'res_005',
      firstName: 'Michael',
      lastName: 'Manager',
      email: 'michael.manager@company.com',
      department: 'Engineering',
      role: 'Engineering Manager',
      seniority: 'Senior',
      skills: ['Leadership', 'Project Management', 'Mentoring'],
      isActive: true,
      startDate: '2019-03-10',
      costPerHour: 120,
      costCenter: 'ENG-001',
      reportingManager: null
    }
  ],
  projects: [
    {
      id: 'proj_001',
      name: 'Enterprise Platform',
      description: 'Next-generation enterprise platform for internal tools',
      status: 'Active',
      priority: 'High',
      startDate: '2024-01-01',
      endDate: '2025-06-30',
      budget: 500000,
      budgetUtilized: 245000,
      projectManager: 'res_005',
      businessOwner: 'res_005',
      department: 'Engineering'
    },
    {
      id: 'proj_002',
      name: 'Mobile App Modernization',
      description: 'Modernizing legacy mobile application',
      status: 'Active',
      priority: 'Medium',
      startDate: '2024-03-01',
      endDate: '2025-09-30',
      budget: 300000,
      budgetUtilized: 120000,
      projectManager: 'res_005',
      businessOwner: 'res_005',
      department: 'Engineering'
    },
    {
      id: 'proj_003',
      name: 'Cloud Migration',
      description: 'Migrating on-premise systems to cloud',
      status: 'Planning',
      priority: 'High',
      startDate: '2024-06-01',
      endDate: '2025-12-31',
      budget: 400000,
      budgetUtilized: 50000,
      projectManager: 'res_005',
      businessOwner: 'res_005',
      department: 'Engineering'
    }
  ],
  allocations: [
    {
      id: 'alloc_001',
      resourceId: 'res_001',
      projectId: 'proj_001',
      workCategoryId: 'cat_001',
      allocationPercentage: 80,
      startDate: '2024-01-01',
      endDate: '2025-06-30',
      hoursPerWeek: 32,
      costPerWeek: 2720,
      status: 'Allocated',
      approvalStatus: 'Approved',
      approvedBy: 'res_005',
      approvedDate: '2023-12-20'
    },
    {
      id: 'alloc_002',
      resourceId: 'res_002',
      projectId: 'proj_002',
      workCategoryId: 'cat_002',
      allocationPercentage: 60,
      startDate: '2024-03-01',
      endDate: '2025-09-30',
      hoursPerWeek: 24,
      costPerWeek: 1560,
      status: 'Allocated',
      approvalStatus: 'Approved',
      approvedBy: 'res_005',
      approvedDate: '2024-02-15'
    },
    {
      id: 'alloc_003',
      resourceId: 'res_003',
      projectId: 'proj_001',
      workCategoryId: 'cat_001',
      allocationPercentage: 100,
      startDate: '2024-01-01',
      endDate: '2025-06-30',
      hoursPerWeek: 40,
      costPerWeek: 3000,
      status: 'Allocated',
      approvalStatus: 'Approved',
      approvedBy: 'res_005',
      approvedDate: '2023-12-20'
    },
    {
      id: 'alloc_004',
      resourceId: 'res_004',
      projectId: 'proj_001',
      workCategoryId: 'cat_003',
      allocationPercentage: 50,
      startDate: '2024-02-01',
      endDate: '2025-06-30',
      hoursPerWeek: 20,
      costPerWeek: 1900,
      status: 'Allocated',
      approvalStatus: 'Pending',
      approvedBy: null,
      approvedDate: null
    }
  ],
  workCategories: [
    {
      id: 'cat_001',
      name: 'Development',
      description: 'Direct development work',
      color: '#3B82F6',
      isActive: true
    },
    {
      id: 'cat_002',
      name: 'Testing',
      description: 'QA and testing activities',
      color: '#10B981',
      isActive: true
    },
    {
      id: 'cat_003',
      name: 'Infrastructure',
      description: 'Infrastructure and DevOps',
      color: '#F59E0B',
      isActive: true
    },
    {
      id: 'cat_004',
      name: 'Documentation',
      description: 'Technical documentation',
      color: '#8B5CF6',
      isActive: true
    },
    {
      id: 'cat_005',
      name: 'Meetings',
      description: 'Internal meetings and coordination',
      color: '#EF4444',
      isActive: true
    }
  ],
  teams: [
    {
      id: 'team_001',
      name: 'Platform Backend',
      description: 'Backend development team for enterprise platform',
      projectIds: ['proj_001'],
      resourceIds: ['res_001', 'res_005'],
      teamLead: 'res_005',
      department: 'Engineering'
    },
    {
      id: 'team_002',
      name: 'QA & Testing',
      description: 'Quality assurance team',
      projectIds: ['proj_001', 'proj_002'],
      resourceIds: ['res_002'],
      teamLead: 'res_005',
      department: 'Engineering'
    },
    {
      id: 'team_003',
      name: 'Frontend & Mobile',
      description: 'Frontend and mobile development team',
      projectIds: ['proj_002'],
      resourceIds: ['res_003'],
      teamLead: 'res_005',
      department: 'Engineering'
    }
  ]
};

// ============= RESOURCE ENDPOINTS =============

app.get('/api/v1/resources', (req, res) => {
  try {
    const { department, role, status } = req.query;
    let resources = database.resources;

    if (department) resources = resources.filter(r => r.department === department);
    if (role) resources = resources.filter(r => r.role === role);
    if (status) resources = resources.filter(r => r.isActive === (status === 'active'));

    res.json({
      success: true,
      data: resources,
      count: resources.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/v1/resources/:id', (req, res) => {
  try {
    const resource = database.resources.find(r => r.id === req.params.id);
    if (!resource) return res.status(404).json({ success: false, error: 'Resource not found' });
    res.json({ success: true, data: resource });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/v1/resources', (req, res) => {
  try {
    const newResource = { id: `res_${Date.now()}`, ...req.body };
    database.resources.push(newResource);
    res.status(201).json({ success: true, data: newResource });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= PROJECT ENDPOINTS =============

app.get('/api/v1/projects', (req, res) => {
  try {
    const { status, department } = req.query;
    let projects = database.projects;

    if (status) projects = projects.filter(p => p.status === status);
    if (department) projects = projects.filter(p => p.department === department);

    res.json({
      success: true,
      data: projects,
      count: projects.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/v1/projects/:id', (req, res) => {
  try {
    const project = database.projects.find(p => p.id === req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    
    // Include allocations for this project
    const allocations = database.allocations.filter(a => a.projectId === req.params.id);
    res.json({ success: true, data: { ...project, allocations } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/v1/projects', (req, res) => {
  try {
    const newProject = { id: `proj_${Date.now()}`, ...req.body };
    database.projects.push(newProject);
    res.status(201).json({ success: true, data: newProject });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= ALLOCATION ENDPOINTS =============

app.get('/api/v1/allocations', (req, res) => {
  try {
    const { resourceId, projectId, status } = req.query;
    let allocations = database.allocations;

    if (resourceId) allocations = allocations.filter(a => a.resourceId === resourceId);
    if (projectId) allocations = allocations.filter(a => a.projectId === projectId);
    if (status) allocations = allocations.filter(a => a.status === status);

    res.json({
      success: true,
      data: allocations,
      count: allocations.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/v1/allocations/:id', (req, res) => {
  try {
    const allocation = database.allocations.find(a => a.id === req.params.id);
    if (!allocation) return res.status(404).json({ success: false, error: 'Allocation not found' });
    res.json({ success: true, data: allocation });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/v1/allocations', (req, res) => {
  try {
    const newAllocation = { id: `alloc_${Date.now()}`, ...req.body };
    database.allocations.push(newAllocation);
    res.status(201).json({ success: true, data: newAllocation });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= WORK CATEGORIES ENDPOINTS =============

app.get('/api/v1/categories', (req, res) => {
  try {
    res.json({
      success: true,
      data: database.workCategories,
      count: database.workCategories.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= TEAMS ENDPOINTS =============

app.get('/api/v1/teams', (req, res) => {
  try {
    res.json({
      success: true,
      data: database.teams,
      count: database.teams.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/v1/teams/:id', (req, res) => {
  try {
    const team = database.teams.find(t => t.id === req.params.id);
    if (!team) return res.status(404).json({ success: false, error: 'Team not found' });

    // Populate team members
    const members = team.resourceIds.map(rid => database.resources.find(r => r.id === rid));
    res.json({ success: true, data: { ...team, members } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= METRICS ENDPOINTS =============

app.get('/api/v1/metrics/dashboard', (req, res) => {
  try {
    const activeAllocations = database.allocations.filter(a => a.status === 'Allocated');
    const totalEngineers = new Set(activeAllocations.map(a => a.resourceId)).size;
    const activeHours = activeAllocations.reduce((sum, a) => sum + a.hoursPerWeek, 0);
    const categories = database.workCategories.length;

    // Calculate allocation by category
    const allocationByCategory = {};
    database.workCategories.forEach(cat => {
      const catAllocations = activeAllocations.filter(a => a.workCategoryId === cat.id);
      const totalPercentage = catAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0);
      allocationByCategory[cat.name] = totalPercentage / Math.max(catAllocations.length, 1);
    });

    res.json({
      success: true,
      data: {
        totalEngineers: totalEngineers.toFixed(1),
        activeHours,
        categories,
        roadmapFocus: 42,
        allocationByCategory,
        thresholds: {
          roadmap: { current: 45, min: 25, max: 60 },
          technicalDebt: { current: 19, min: 5, max: 20 },
          bugFixes: { current: 18, min: 8, max: 15 },
          security: { current: 10, min: 5, max: 15 },
          infrastructure: { current: 8, min: 3, max: 10 }
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/v1/metrics/resource-utilization', (req, res) => {
  try {
    const allocations = database.allocations.filter(a => a.status === 'Allocated');
    const utilization = {};

    database.resources.forEach(resource => {
      const resourceAllocations = allocations.filter(a => a.resourceId === resource.id);
      const totalPercentage = resourceAllocations.reduce((sum, a) => sum + a.allocationPercentage, 0);
      utilization[resource.id] = {
        name: `${resource.firstName} ${resource.lastName}`,
        utilization: totalPercentage,
        allocations: resourceAllocations.length
      };
    });

    res.json({ success: true, data: utilization });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============= HEALTH CHECK =============

app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, message: 'Backend server is running' });
});

// ============= ERROR HANDLING =============

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// ============= START SERVER =============

app.listen(PORT, () => {
  console.log(`✓ Resource Allocation Dashboard Backend`);
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ API available at http://localhost:${PORT}/api/v1`);
});
