
const jobApplicationFactory = require('../factories/job-application.factory');

module.exports = {
    async up(queryInterface, Sequelize) {
        // Get existing users
        const users = await queryInterface.sequelize.query(
            'SELECT id FROM users',
            {
                type: Sequelize.QueryTypes.SELECT
            }
        );

        if (users.length === 0) {
            throw new Error('No users found. Please seed users first.');
        }

        const applications = [];

        for (const user of users) {
            for (let i = 0; i < 5; i++) {
                applications.push(
                    jobApplicationFactory(user.id)
                );
            }
        }

        await queryInterface.bulkInsert(
            'job_applications',
            applications
        );
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete(
            'job_applications',
            null,
            {}
        );
    }
};
