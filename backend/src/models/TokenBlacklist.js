const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const TokenBlacklist = sequelize.define(
    'TokenBlacklist',
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        token: {
            type: DataTypes.STRING(512),
            allowNull: false,
            unique: true
        },
        expiresAt: {
            type: DataTypes.DATE,
            allowNull: false
        }
    },
    {
        tableName: 'token_blacklist',
        timestamps: true,
        updatedAt: false
    }
);

module.exports = TokenBlacklist;