
const userFactory = require('../factories/user.factory');
module.exports = {
    async up(queryInterface) {
        const users = [];

        // Create 10 dummy users
        for (let i = 0; i < 10; i++) {
            users.push(await userFactory());
        }

        // Create one test user with known credentials
        users.push(await userFactory({
            name: 'Admin',
            email: 'admin@gmail.com',
            password: await require('bcrypt').hash('admin@1234', 10)
        }));
        await queryInterface.bulkInsert('users', users);
    },

    async down(queryInterface) {
      await queryInterface.bulkDelete('users', null, {});
    }
};
