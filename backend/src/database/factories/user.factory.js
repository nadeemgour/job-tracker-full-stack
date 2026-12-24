
const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

const userFactory = async (overrides = {}) => {
    const now = new Date();

    return {
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: await bcrypt.hash('password123', 10),
        createdAt: now,
        updatedAt: now,
        ...overrides
    };
};

module.exports = userFactory;
