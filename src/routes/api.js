const express = require('express');
const router = express.Router();

const statsModel = require('../models/statsModel');
const reportModel = require('../models/reportModel');
const searchModel = require('../models/searchModel');

// Dashboard: KPI + doanh thu theo tháng
router.get('/dashboard', async (req, res, next) => {
  try {
    const [kpi, salesByMonth] = await Promise.all([
      statsModel.getMainKpis(),
      statsModel.getSalesByMonth(),
    ]);
    res.json({ kpi, salesByMonth });
  } catch (err) {
    next(err);
  }
});

// Thống kê theo thời gian
router.get('/stats/time', async (req, res, next) => {
  try {
    const { fromDate, toDate } = req.query;
    const rows = await statsModel.getStatsByTime({ fromDate, toDate });
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

// Thống kê khách hàng
router.get('/stats/customers', async (req, res, next) => {
  try {
    const rows = await statsModel.getStatsByCustomer();
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

// Thống kê sản phẩm
router.get('/stats/products', async (req, res, next) => {
  try {
    const rows = await statsModel.getStatsByProduct();
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

// Báo cáo đơn hàng
router.get('/reports/orders', async (req, res, next) => {
  try {
    const rows = await reportModel.getOrdersSummary();
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

// Báo cáo doanh thu theo khoảng thời gian
router.get('/reports/sales', async (req, res, next) => {
  try {
    const { fromDate, toDate } = req.query;
    const rows = await reportModel.getSalesByDateRange({ fromDate, toDate });
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

// Tìm kiếm đơn hàng (pivot)
router.get('/search/orders', async (req, res, next) => {
  try {
    const { fromDate, toDate, customerNumber, productCode } = req.query;
    const rows = await searchModel.searchOrders({
      fromDate,
      toDate,
      customerNumber,
      productCode,
    });
    res.json({ rows });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
