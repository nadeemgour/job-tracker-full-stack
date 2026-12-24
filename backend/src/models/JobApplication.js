
const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const JobApplication = sequelize.define(
    'JobApplication',
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        companyName: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        jobTitle: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        jobUrl: {
            type: DataTypes.STRING(500),
            allowNull: true
        },
        location: {
            type: DataTypes.STRING(150),
            allowNull: true
        },
        employmentType: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        workMode: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        salary: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM(
                'saved',
                'applied',
                'interview',
                'offer',
                'rejected',
                'withdrawn'
            ),
            allowNull: false,
            defaultValue: 'saved'
        },
        appliedAt: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    },
    {
        tableName: 'job_applications',
        timestamps: true
    }
);

module.exports = JobApplication;
