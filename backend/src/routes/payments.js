
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/payments');
const { authMiddleware } = require('../utils/auth');

router.post('/mpesa/stk-push', authMiddleware, ctrl.stkPush);
router.post('/mpesa/callback', ctrl.callback);

module.exports = router;
