
const { faker } = require('@faker-js/faker');

const jobApplicationFactory = (userId, overrides = {}) => {
    const now = new Date();

    return {
        userId,
        companyName: faker.company.name(),
        jobTitle: faker.person.jobTitle(),
        jobUrl: faker.internet.url(),
        location: faker.location.city(),
        employmentType: faker.helpers.arrayElement([
            'Full-time',
            'Part-time',
            'Contract'
        ]),
        workMode: faker.helpers.arrayElement([
            'Remote',
            'Hybrid',
            'On-site'
        ]),
        salary: '₹5-8 LPA',
        status: faker.helpers.arrayElement([
            'saved',
            'applied',
            'interview',
            'offer',
            'rejected',
            'withdrawn'
        ]),
        appliedAt: faker.date.recent().toISOString().split('T')[0],
        notes: faker.lorem.sentence(),
        createdAt: now,
        updatedAt: now,
        ...overrides
    };
};

module.exports = jobApplicationFactory;
