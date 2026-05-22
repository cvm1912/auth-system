const { userService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse: SuccessResponse, errorResponse: ErrorResponse } = require('../utils/common');

/**
 * POST : /users
 * req-body : { "email": "user@example.com", "password": "secret" }
 */
async function signup(req, res) {
    try {
        const user = await userService.createUser({
            email: req.body.email,
            password: req.body.password
        });
        SuccessResponse.message = 'Successfully created a new user';
        SuccessResponse.data = user;
        return res.status(StatusCodes.CREATED).json({ SuccessResponse });
    } catch (err) {
        ErrorResponse.message = err.message || 'Something went wrong while creating user';
        ErrorResponse.error = { explanation: err.explanation || err.message };
        return res.status(err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json({ ErrorResponse });
    }
}

/**
 * GET : /users/:id
 * req-body : {}
 */
async function getUser(req, res) {
    try {
        const user = await userService.getUser(req.params.id);
        SuccessResponse.data = user;
        SuccessResponse.message = 'Successfully fetched user';
        return res.status(StatusCodes.OK).json({ SuccessResponse });
    } catch (err) {
        ErrorResponse.message = err.message || 'Something went wrong while fetching user';
        ErrorResponse.error = { explanation: err.explanation || err.message };
        return res.status(err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json({ ErrorResponse });
    }
}

/**
 * DELETE : /users/:id
 * req-body : {}
 */
async function deleteUser(req, res) {
    try {
        const response = await userService.deleteUser(req.params.id);
        SuccessResponse.data = response;
        SuccessResponse.message = 'Successfully deleted the user';
        return res.status(StatusCodes.OK).json({ SuccessResponse });
    } catch (err) {
        ErrorResponse.message = err.message || 'Something went wrong while deleting user';
        ErrorResponse.error = { explanation: err.explanation || err.message };
        return res.status(err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json({ ErrorResponse });
    }
}

module.exports = { signup, getUser, deleteUser };
