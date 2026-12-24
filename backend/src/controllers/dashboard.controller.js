const dashboardService = require('../services/dashboard.service');
const sendResponse = require('../utils/response');

const getStats = async (req, res, next) => {
    try {
        const stats = await dashboardService.getDashboardStats(req.user.id);

        return sendResponse(
            res,
            200,
            true,
            'Dashboard statistics fetched successfully',
            stats
        );
    } catch (error) {
        next(error);
    }
};

module.exports = { getStats };