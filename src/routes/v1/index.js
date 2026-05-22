const express = require('express');
const router = express.Router();
const {userController} = require('../../controllers')
const {userMiddleware} = require('../../middlewares')

router.post('/signup', userMiddleware.validateCreateRequest, userController.signup);

module.exports = router;