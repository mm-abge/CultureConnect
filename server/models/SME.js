const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SME = sequelize.define('SME', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: { notEmpty: true },
  },
  contact: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: { notEmpty: true },
  },
  portfolio_link: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
}, {
  tableName: 'smes',
  timestamps: true,
});

module.exports = SME;
