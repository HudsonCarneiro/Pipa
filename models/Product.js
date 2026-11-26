const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  name: {
      type: DataTypes.STRING,
      allowNull: false
  },
  price:{
    type: DataType.DECIMAL[10,2],
    allowNull: false
  },
  stock:{
    type: DataType.INTEGER,
    allowNull: false
  },
  categoryId:{
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: 'Categories',
        key: 'id',
    },
  },
  status: {
    type: DataTypes.CHAR(1),
    allowNull: false,
  }
});
Product.associate = (models)=> {
    Product.belongsTo(models.Category,{
        foreignKey: 'categoryId'
    });
}

module.exports = Product;