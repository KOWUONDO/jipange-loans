
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/users');
const { authMiddleware } = require('../utils/auth');

router.get('/me', authMiddleware, ctrl.me);

module.exports = router;
