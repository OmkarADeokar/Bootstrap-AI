const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ResourceAllocation = sequelize.define('ResourceAllocation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  project_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'projects',
      key: 'id'
    }
  },
  team_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'teams',
      key: 'id'
    }
  },
  engineer_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'engineers',
      key: 'id'
    }
  },
  work_category_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'work_categories',
      key: 'id'
    }
  },
  allocation_date: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: 'Date of the allocation (typically month start)'
  },
  fte_allocated: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 1
    },
    comment: 'FTE allocation (0.0 to 1.0)'
  },
  hours_allocated: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  allocation_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'resource_allocations',
  indexes: [
    {
      fields: ['project_id', 'allocation_date']
    },
    {
      fields: ['engineer_id', 'allocation_date']
    },
    {
      fields: ['work_category_id']
    },
    {
      fields: ['allocation_date']
    }
  ]
});

module.exports = ResourceAllocation;