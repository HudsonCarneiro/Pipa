const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const USER_ROLES = ['ADMIN', 'VENDEDOR'];

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false,
    validate: { notEmpty: true }
  },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: { notEmpty: true }
  },
  role: {
    type: DataTypes.ENUM(...USER_ROLES),
    allowNull: false,
    defaultValue: 'VENDEDOR'
  }
}, {
  tableName: 'users',
  indexes: [
    { unique: true, fields: ['email'], name: 'users_email_unique' }
  ],
  defaultScope: {
    attributes: { exclude: ['password'] }
  }
});

User.ROLES = USER_ROLES;

User.associate = (models) => {
  User.hasMany(models.Lead, {
    foreignKey: 'userId',
    as: 'leads'
  });
};

module.exports = User;