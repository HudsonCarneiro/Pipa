const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
  name: {
      type: DataTypes.STRING,
      allowNull: false
  },
  status: {
    type: DataTypes.CHAR(1),
    allowNull: false,
  }
});

Category.associate = (models) => {
  Category.hasMany(models.Product, {
    foreignKey: 'categoryId'
  })
}
module.exports = Category;