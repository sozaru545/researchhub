const express = require('express');
const router = express.Router();
const { register, login, logout, profile } = require('../controllers/authController');
const isAuthenticated = require('../middleware/authenticationMiddleware');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', isAuthenticated, profile);

module.exports = router;