const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Engineer = sequelize.define('Engineer', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  role: {
    type: DataTypes.ENUM('junior_engineer', 'mid_level_engineer', 'senior_engineer', 'lead_engineer', 'principal_engineer'),
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  team_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'teams',
      key: 'id'
    }
  },
  hourly_rate: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  fte_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 100.00,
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
  tableName: 'engineers',
  indexes: [
    {
      fields: ['team_id']
    },
    {
      fields: ['role']
    },
    {
      fields: ['location']
    },
    {
      unique: true,
      fields: ['email']
    }
  ]
});

module.exports = Engineer;