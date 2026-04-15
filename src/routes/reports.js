const express = require('express');
const router = express.Router();

const reportController = require('../controllers/reportController');

// Báo cáo tổng hợp đơn hàng / doanh thu
router.get('/orders', reportController.getOrdersReport);

// Báo cáo chi tiết theo khoảng thời gian
router.get('/sales', reportController.getSalesReportForm);
router.post('/sales', reportController.postSalesReport);

module.exports = router;
