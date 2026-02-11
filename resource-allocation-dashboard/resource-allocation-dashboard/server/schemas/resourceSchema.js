/**
 * Resource Allocation Data Schema
 * Defines the structure for all resource-related data in the system
 */

const resourceSchema = {
  // User/Resource Entity
  resource: {
    id: String, // Unique identifier
    firstName: String,
    lastName: String,
    email: String,
    department: String, // Engineering, Product, Sales, etc.
    role: String, // Engineer, Tech Lead, Manager, etc.
    seniority: String, // Junior, Mid, Senior, Principal
    skills: [String], // Technical skills
    isActive: Boolean,
    startDate: Date,
    endDate: Date, // Optional, for contract workers
    costPerHour: Number,
    costCenter: String,
    reportingManager: String, // Resource ID
    createdAt: Date,
    updatedAt: Date,
  },

  // Project Entity
  project: {
    id: String,
    name: String,
    description: String,
    status: String, // Active, Completed, On-Hold, Planning
    priority: String, // High, Medium, Low
    startDate: Date,
    endDate: Date,
    budget: Number,
    budgetUtilized: Number,
    projectManager: String, // Resource ID
    businessOwner: String, // Resource ID
    department: String,
    createdAt: Date,
    updatedAt: Date,
  },

  // Work Category Entity
  workCategory: {
    id: String,
    name: String, // Development, Testing, Documentation, etc.
    description: String,
    color: String, // For UI visualization
    isActive: Boolean,
    createdAt: Date,
    updatedAt: Date,
  },

  // Resource Allocation Entity (Main pivot point)
  allocation: {
    id: String,
    resourceId: String, // FK to resource
    projectId: String, // FK to project
    workCategoryId: String, // FK to workCategory
    allocationPercentage: Number, // 0-100
    startDate: Date,
    endDate: Date,
    hoursPerWeek: Number,
    costPerWeek: Number,
    status: String, // Allocated, Pending, Completed
    notes: String,
    approvalStatus: String, // Pending, Approved, Rejected
    approvedBy: String, // Resource ID
    approvedDate: Date,
    createdAt: Date,
    updatedAt: Date,
  },

  // Sprint Entity
  sprint: {
    id: String,
    projectId: String, // FK to project
    name: String,
    description: String,
    startDate: Date,
    endDate: Date,
    status: String, // Planning, Active, Completed, Cancelled
    goal: String,
    createdAt: Date,
    updatedAt: Date,
  },

  // Epic Entity
  epic: {
    id: String,
    projectId: String, // FK to project
    name: String,
    description: String,
    status: String, // Backlog, In Progress, Completed
    priority: String, // High, Medium, Low
    estimatedHours: Number,
    actualHours: Number,
    createdAt: Date,
    updatedAt: Date,
  },

  // Team Entity
  team: {
    id: String,
    name: String,
    description: String,
    projectIds: [String], // FK to projects
    resourceIds: [String], // FK to resources
    teamLead: String, // Resource ID
    department: String,
    createdAt: Date,
    updatedAt: Date,
  },

  // Executive Dashboard Metrics
  dashboardMetrics: {
    id: String,
    metricType: String, // ResourceUtilization, ProjectHealth, BudgetTracking, etc.
    title: String,
    value: Number,
    unit: String, // %, hours, dollars, etc.
    trend: String, // Up, Down, Stable
    trendValue: Number, // Percentage change
    lastUpdated: Date,
    dimensions: {
      department: String,
      project: String,
      timeRange: String, // Week, Month, Quarter
    },
  },

  // Audit Log
  auditLog: {
    id: String,
    entityType: String, // allocation, resource, project, etc.
    entityId: String,
    action: String, // Create, Update, Delete
    changes: Object, // Previous and new values
    userId: String, // Resource ID of who made the change
    timestamp: Date,
    ipAddress: String,
    userAgent: String,
  },
};

module.exports = resourceSchema;
