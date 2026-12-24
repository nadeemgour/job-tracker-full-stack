const jwt = require('jsonwebtoken');
const User = require('../models/User');
const TokenBlacklist = require('../models/TokenBlacklist');

const sendResponse = require('../utils/response');

const authMiddleware = async(req, res, next) =>{
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ') ) {
            return sendResponse(res, 401, false, 'Authentication token is required!');
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.id, {
            attributes: ['id', 'name', 'email']
        });

        if (!user) {
            return sendResponse(
                res, 401, false, 'User Not found'
            );
        }

        const blacklistedToken = await TokenBlacklist.findOne({ where: { token } });
        if (blacklistedToken) {
            return sendResponse(res, 401, false, 'Your session has expired. Please login again.');
        }

        req.user = user;
        next();
    } catch (error) {
        return sendResponse(res, 401, false, 'Invalid or expired token');
    }
}

module.exports = authMiddleware;