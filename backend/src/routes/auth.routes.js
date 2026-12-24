const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validation.middleware');
const { registerValidation, loginValidation } = require('../validators/auth.validator');

router.post('/register', registerValidation, validate,  authController.register);
router.post('/login', loginValidation, validate, authController.login);
router.get('/profile', authMiddleware , authController.profile);
router.post('/logout', authMiddleware, authController.logout);
 

module.exports = router;