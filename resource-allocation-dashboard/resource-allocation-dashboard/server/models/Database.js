/**
 * Database Models
 * Mongoose/TypeORM compatible schema definitions for the resource allocation system
 */

// Example using MongoDB/Mongoose patterns

const resourceSchema = {
  _id: 'ObjectId',
  firstName: 'String',
  lastName: 'String',
  email: { type: 'String', unique: true, required: true },
  department: 'String',
  role: 'String',
  seniority: 'String',
  skills: ['String'],
  isActive: { type: 'Boolean', default: true },
  startDate: 'Date',
  endDate: 'Date',
  costPerHour: 'Number',
  costCenter: 'String',
  reportingManager: { type: 'ObjectId', ref: 'Resource' },
  timestamps: true,
};

const projectSchema = {
  _id: 'ObjectId',
  name: { type: 'String', required: true },
  description: 'String',
  status: { type: 'String', enum: ['Active', 'Completed', 'On-Hold', 'Planning'], default: 'Planning' },
  priority: { type: 'String', enum: ['High', 'Medium', 'Low'] },
  startDate: 'Date',
  endDate: 'Date',
  budget: 'Number',
  budgetUtilized: 'Number',
  projectManager: { type: 'ObjectId', ref: 'Resource' },
  businessOwner: { type: 'ObjectId', ref: 'Resource' },
  department: 'String',
  timestamps: true,
};

const allocationSchema = {
  _id: 'ObjectId',
  resourceId: { type: 'ObjectId', ref: 'Resource', required: true },
  projectId: { type: 'ObjectId', ref: 'Project', required: true },
  workCategoryId: { type: 'ObjectId', ref: 'WorkCategory' },
  allocationPercentage: { type: 'Number', min: 0, max: 100, required: true },
  startDate: { type: 'Date', required: true },
  endDate: 'Date',
  hoursPerWeek: 'Number',
  costPerWeek: 'Number',
  status: { type: 'String', enum: ['Allocated', 'Pending', 'Completed'], default: 'Pending' },
  approvalStatus: { type: 'String', enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  approvedBy: { type: 'ObjectId', ref: 'Resource' },
  approvedDate: 'Date',
  notes: 'String',
  timestamps: true,
};

const workCategorySchema = {
  _id: 'ObjectId',
  name: { type: 'String', required: true, unique: true },
  description: 'String',
  color: 'String',
  isActive: { type: 'Boolean', default: true },
  timestamps: true,
};

const teamSchema = {
  _id: 'ObjectId',
  name: { type: 'String', required: true },
  description: 'String',
  projectIds: [{ type: 'ObjectId', ref: 'Project' }],
  resourceIds: [{ type: 'ObjectId', ref: 'Resource' }],
  teamLead: { type: 'ObjectId', ref: 'Resource' },
  department: 'String',
  timestamps: true,
};

const sprintSchema = {
  _id: 'ObjectId',
  projectId: { type: 'ObjectId', ref: 'Project', required: true },
  name: 'String',
  description: 'String',
  startDate: 'Date',
  endDate: 'Date',
  status: { type: 'String', enum: ['Planning', 'Active', 'Completed', 'Cancelled'] },
  goal: 'String',
  timestamps: true,
};

const epicSchema = {
  _id: 'ObjectId',
  projectId: { type: 'ObjectId', ref: 'Project', required: true },
  name: 'String',
  description: 'String',
  status: { type: 'String', enum: ['Backlog', 'In Progress', 'Completed'] },
  priority: { type: 'String', enum: ['High', 'Medium', 'Low'] },
  estimatedHours: 'Number',
  actualHours: 'Number',
  timestamps: true,
};

const dashboardMetricsSchema = {
  _id: 'ObjectId',
  metricType: { type: 'String', required: true }, // ResourceUtilization, ProjectHealth, etc.
  title: 'String',
  value: 'Number',
  unit: 'String',
  trend: { type: 'String', enum: ['Up', 'Down', 'Stable'] },
  trendValue: 'Number',
  dimensions: {
    department: 'String',
    project: 'String',
    timeRange: 'String',
  },
  lastUpdated: { type: 'Date', default: 'Date.now' },
};

const auditLogSchema = {
  _id: 'ObjectId',
  entityType: 'String',
  entityId: 'ObjectId',
  action: { type: 'String', enum: ['Create', 'Update', 'Delete'] },
  changes: 'Object',
  userId: { type: 'ObjectId', ref: 'Resource' },
  timestamp: { type: 'Date', default: 'Date.now' },
  ipAddress: 'String',
  userAgent: 'String',
};

module.exports = {
  resourceSchema,
  projectSchema,
  allocationSchema,
  workCategorySchema,
  teamSchema,
  sprintSchema,
  epicSchema,
  dashboardMetricsSchema,
  auditLogSchema,
};
