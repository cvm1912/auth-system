const express = require('express');
const router = express.Router();
const {userController} = require('../../controllers')
const {userMiddleware} = require('../../middlewares')

router.post('/signup', userMiddleware.validateCreateRequest, userController.createUser);

module.exports = router;