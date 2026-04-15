const statsModel = require('../models/statsModel');

exports.getDashboard = async (req, res, next) => {
  try {
    const [kpi, salesByMonth] = await Promise.all([
      statsModel.getMainKpis(),
      statsModel.getSalesByMonth(),
    ]);

    res.render('dashboard', {
      title: 'Dashboard thống kê',
      kpi,
      salesByMonth,
    });
  } catch (err) {
    next(err);
  }
};

exports.getStatsByTime = async (req, res, next) => {
  try {
    const { fromDate, toDate } = req.query;
    const rows = await statsModel.getStatsByTime({ fromDate, toDate });

    res.render('stats/time', {
      title: 'Thống kê theo thời gian',
      rows,
      fromDate,
      toDate,
    });
  } catch (err) {
    next(err);
  }
};

exports.getStatsByCustomer = async (req, res, next) => {
  try {
    const rows = await statsModel.getStatsByCustomer();

    res.render('stats/customers', {
      title: 'Thống kê theo khách hàng',
      rows,
    });
  } catch (err) {
    next(err);
  }
};

exports.getStatsByProduct = async (req, res, next) => {
  try {
    const rows = await statsModel.getStatsByProduct();

    res.render('stats/products', {
      title: 'Thống kê theo mặt hàng',
      rows,
    });
  } catch (err) {
    next(err);
  }
};

exports.getSalesByMonthApi = async (req, res, next) => {
  try {
    const data = await statsModel.getSalesByMonth();
    res.json({ data });
  } catch (err) {
    next(err);
  }
};
