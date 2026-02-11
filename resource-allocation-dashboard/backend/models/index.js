const Project = require('./Project');
const Team = require('./Team');
const Engineer = require('./Engineer');
const WorkCategory = require('./WorkCategory');
const ResourceAllocation = require('./ResourceAllocation');
const Threshold = require('./Threshold');

// Project - Team associations
Project.hasMany(Team, {
  foreignKey: 'project_id',
  as: 'teams',
  onDelete: 'CASCADE'
});
Team.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project'
});

// Team - Engineer associations
Team.hasMany(Engineer, {
  foreignKey: 'team_id',
  as: 'engineers'
});
Engineer.belongsTo(Team, {
  foreignKey: 'team_id',
  as: 'team'
});

// Project - ResourceAllocation associations
Project.hasMany(ResourceAllocation, {
  foreignKey: 'project_id',
  as: 'allocations',
  onDelete: 'CASCADE'
});
ResourceAllocation.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project'
});

// Team - ResourceAllocation associations
Team.hasMany(ResourceAllocation, {
  foreignKey: 'team_id',
  as: 'allocations'
});
ResourceAllocation.belongsTo(Team, {
  foreignKey: 'team_id',
  as: 'team'
});

// Engineer - ResourceAllocation associations
Engineer.hasMany(ResourceAllocation, {
  foreignKey: 'engineer_id',
  as: 'allocations',
  onDelete: 'CASCADE'
});
ResourceAllocation.belongsTo(Engineer, {
  foreignKey: 'engineer_id',
  as: 'engineer'
});

// WorkCategory - ResourceAllocation associations
WorkCategory.hasMany(ResourceAllocation, {
  foreignKey: 'work_category_id',
  as: 'allocations'
});
ResourceAllocation.belongsTo(WorkCategory, {
  foreignKey: 'work_category_id',
  as: 'work_category'
});

// Project - Threshold associations
Project.hasMany(Threshold, {
  foreignKey: 'project_id',
  as: 'thresholds',
  onDelete: 'CASCADE'
});
Threshold.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project'
});

// WorkCategory - Threshold associations
WorkCategory.hasMany(Threshold, {
  foreignKey: 'work_category_id',
  as: 'thresholds'
});
Threshold.belongsTo(WorkCategory, {
  foreignKey: 'work_category_id',
  as: 'work_category'
});

module.exports = {
  Project,
  Team,
  Engineer,
  WorkCategory,
  ResourceAllocation,
  Threshold
};