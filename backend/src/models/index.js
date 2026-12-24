
const User = require('./User');
const JobApplication = require('./JobApplication');
const TokenBlacklist = require('./TokenBlacklist');


// User has many job applications
User.hasMany(JobApplication, {
    foreignKey: 'userId',
    as: 'jobApplications'
});

// Job application belongs to a user
JobApplication.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

module.exports = {
    User,
    JobApplication,
    TokenBlacklist
};
