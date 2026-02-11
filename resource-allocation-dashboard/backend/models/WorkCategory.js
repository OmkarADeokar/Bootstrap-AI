const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const WorkCategory = sequelize.define('WorkCategory', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  color_code: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Tailwind CSS color class (e.g., bg-indigo-600)'
  },
  display_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'work_categories',
  indexes: [
    {
      fields: ['name']
    },
    {
      fields: ['display_order']
    }
  ]
});

module.exports = WorkCategory;