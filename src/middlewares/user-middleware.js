const { StatusCodes } = require('http-status-codes');
const { errorResponse: ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    if (!req.body.email) {
        ErrorResponse.message = 'email not provided in request body';
        ErrorResponse.error = { explanation: 'email is required to create a user' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    if (!req.body.password) {
        ErrorResponse.message = 'password not provided in request body';
        ErrorResponse.error = { explanation: 'password is required to create a user' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    next();
}

module.exports = { validateCreateRequest };
