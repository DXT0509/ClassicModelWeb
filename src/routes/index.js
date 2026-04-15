const express = require('express');
const router = express.Router();

const statsController = require('../controllers/statsController');

// Trang dashboard chính
router.get('/', statsController.getDashboard);

module.exports = router;
