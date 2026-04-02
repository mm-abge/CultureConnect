const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const SME = require('./SME');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  sme_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: SME, key: 'id' },
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: { notEmpty: true },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: { min: 0 },
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: { notEmpty: true },
  },
  status: {
    type: DataTypes.ENUM('available', 'unavailable'),
    defaultValue: 'available',
  },
}, {
  tableName: 'products',
  timestamps: true,
});

Product.belongsTo(SME, { foreignKey: 'sme_id', as: 'sme' });
SME.hasMany(Product, { foreignKey: 'sme_id', as: 'products' });

module.exports = Product;
