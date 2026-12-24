const { JobApplication } = require('../models');
const { Op } = require('sequelize');

const getDashboardStats = async (userId) => {
    const totalApplications = await JobApplication.count({
        where: { userId }
    });

    const statusCounts = await JobApplication.findAll({
        attributes: [
            'status',
            [JobApplication.sequelize.fn('COUNT', JobApplication.sequelize.col('id')), 'count']
        ],
        where: { userId },
        group: ['status'],
        raw: true
    });

    const stats = {
        total: totalApplications,
        saved: 0,
        applied: 0,
        interview: 0,
        offer: 0,
        rejected: 0,
        withdrawn: 0
    };

    statusCounts.forEach(item => {
        stats[item.status] = Number(item.count);
    });

    return stats;
};

module.exports = { getDashboardStats };