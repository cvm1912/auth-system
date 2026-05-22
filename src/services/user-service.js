const { userRepository } = require('../repositories');
const { AppError } = require('../utils/error');
const { StatusCodes } = require('http-status-codes');

const userRepo = new userRepository();

async function createUser(data) {
    try {
        const user = await userRepo.create(data);
        return user;
    } catch (err) {
        if (err.name == 'SequelizeValidationError' || err.name == 'SequelizeUniqueConstraintError') {
            throw new AppError(err.errors.map(e => e.message).join(', '), StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Failed to create user', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getUser(id) {
    try {
        const user = await userRepo.get(id);
        return user;
    } catch (err) {
        if (err.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('User not found', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Failed to fetch user', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function deleteUser(id) {
    try {
        const response = await userRepo.destroy(id);
        return response;
    } catch (err) {
        if (err.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('User not found', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Failed to delete user', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = { createUser, getUser, deleteUser };
