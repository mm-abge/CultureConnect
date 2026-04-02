const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Area = require('./Area');

const Resident = sequelize.define('Resident', {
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
  area_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Area, key: 'id' },
  },
  age_group: {
    type: DataTypes.STRING(30),
    allowNull: false,
    validate: { notEmpty: true },
  },
  gender: {
    type: DataTypes.STRING(20),
    allowNull: false,
    validate: { notEmpty: true },
  },
  interests: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'residents',
  timestamps: true,
});

Resident.belongsTo(Area, { foreignKey: 'area_id', as: 'area' });
Area.hasMany(Resident, { foreignKey: 'area_id', as: 'residents' });

module.exports = Resident;
