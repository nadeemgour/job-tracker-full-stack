const { Op } = require('sequelize');
const { TokenBlacklist } = require('../models');


const cleanupExpiredTokens = async () => {
    try {
        const deletedCount = await TokenBlacklist.destroy({
            where: {
                expiresAt: {
                    [Op.lt]: new Date()
                }
            }
        });

        console.log(`${deletedCount} expired tokens deleted.`);
    } catch (error) {
        console.error('Token cleanup failed:', error);
    }
};

module.exports = cleanupExpiredTokens;