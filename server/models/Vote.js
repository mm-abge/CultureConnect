const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Resident = require('./Resident');
const Product = require('./Product');

const Vote = sequelize.define('Vote', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  resident_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Resident, key: 'id' },
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Product, key: 'id' },
  },
  value: {
    type: DataTypes.ENUM('Yes', 'No'),
    allowNull: false,
  },
}, {
  tableName: 'votes',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['resident_id', 'product_id'],
    },
  ],
});

Vote.belongsTo(Resident, { foreignKey: 'resident_id', as: 'resident' });
Vote.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
Resident.hasMany(Vote, { foreignKey: 'resident_id', as: 'votes' });
Product.hasMany(Vote, { foreignKey: 'product_id', as: 'votes' });

module.exports = Vote;
