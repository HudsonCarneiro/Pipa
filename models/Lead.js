const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LEAD_STATUS = ['NOVO', 'CONTATADO', 'QUALIFICADO', 'DESCARTADO', 'CONVERTIDO'];

const Lead = sequelize.define('Lead', {
    name: {
        type: DataTypes.STRING(120),
        allowNull: false,
        validate: {notEmpty: true }
    },
    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        validate: { isEmail: true } 
    },
    phone: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    company: {
        type: DataTypes.STRING(120),
        allowNull: true 
    },
    source: {
        type: DataTypes.STRING(60),
        allowNull: false, 
        defaultValue: 'MANUAL'
    },
    status: {
        type: DataTypes.ENUM(...LEAD_STATUS),
        allowNull: false,
        defaultValue: 'NOVO'
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false 
    }
}, {
    tableName: 'leads',
    indexes: [
        { unique: true, fields: ['email'], name: 'leads_email_unique' }
    ]
});

Lead.STATUS = LEAD_STATUS;

Lead.associate = (models) => {
    Lead.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'owner',
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
    });
};

module.exports = Lead;