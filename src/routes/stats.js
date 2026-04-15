const express = require('express');
const router = express.Router();

const statsController = require('../controllers/statsController');

// Thống kê theo thời gian
router.get('/time', statsController.getStatsByTime);

// Thống kê theo khách hàng
router.get('/customers', statsController.getStatsByCustomer);

// Thống kê theo mặt hàng / sản phẩm
router.get('/products', statsController.getStatsByProduct);

// API trả dữ liệu cho chart (ví dụ doanh thu theo tháng)
router.get('/api/sales-by-month', statsController.getSalesByMonthApi);

module.exports = router;
