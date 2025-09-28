
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/loans');
const { authMiddleware, adminOnly } = require('../utils/auth');

router.post('/', authMiddleware, ctrl.apply);
router.get('/', authMiddleware, ctrl.list);
router.get('/:id', authMiddleware, ctrl.get);
router.put('/:id/approve', authMiddleware, adminOnly, ctrl.approve);
router.put('/:id/reject', authMiddleware, adminOnly, ctrl.reject);

module.exports = router;
