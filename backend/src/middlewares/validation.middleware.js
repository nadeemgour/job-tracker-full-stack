
const { validationResult } = require('express-validator');
const sendResponse = require('../utils/response');

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return sendResponse(
            res,
            422,
            false,
            'Validation failed',
            errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        );
    }

    next();
};

module.exports = validate;
