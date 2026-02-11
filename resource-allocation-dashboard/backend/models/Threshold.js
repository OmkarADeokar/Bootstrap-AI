const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Threshold = sequelize.define('Threshold', {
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
  work_category_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'work_categories',
      key: 'id'
    }
  },
  min_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  max_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  target_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    validate: {
      min: 0,
      max: 100
    }
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'thresholds',
  indexes: [
    {
      unique: true,
      fields: ['project_id', 'work_category_id']
    }
  ],
  validate: {
    minLessThanMax() {
      if (this.min_percentage >= this.max_percentage) {
        throw new Error('min_percentage must be less than max_percentage');
      }
    }
  }
});

module.exports = Threshold;