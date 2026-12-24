
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('job_applications', {
            id: {
                type: Sequelize.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            userId: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            companyName: {
                type: Sequelize.STRING(150),
                allowNull: false
            },
            jobTitle: {
                type: Sequelize.STRING(150),
                allowNull: false
            },
            jobUrl: {
                type: Sequelize.STRING(500),
                allowNull: true
            },
            location: {
                type: Sequelize.STRING(150),
                allowNull: true
            },
            employmentType: {
                type: Sequelize.STRING(50),
                allowNull: true
            },
            workMode: {
                type: Sequelize.STRING(50),
                allowNull: true
            },
            salary: {
                type: Sequelize.STRING(100),
                allowNull: true
            },
            status: {
                type: Sequelize.ENUM(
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
                type: Sequelize.DATEONLY,
                allowNull: true
            },
            notes: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });

        await queryInterface.addIndex(
            'job_applications',
            ['userId']
        );

        await queryInterface.addIndex(
            'job_applications',
            ['userId', 'status']
        );
    },

    async down(queryInterface) {
        await queryInterface.dropTable('job_applications');
    }
};
