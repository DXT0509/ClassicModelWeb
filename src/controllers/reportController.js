const reportModel = require('../models/reportModel');

exports.getOrdersReport = async (req, res, next) => {
  try {
    const rows = await reportModel.getOrdersSummary();

    res.render('reports/orders', {
      title: 'Báo cáo đơn hàng',
      rows,
    });
  } catch (err) {
    next(err);
  }
};

exports.getSalesReportForm = (req, res) => {
  res.render('reports/sales-form', {
    title: 'Báo cáo doanh thu theo thời gian',
  });
};

exports.postSalesReport = async (req, res, next) => {
  try {
    const { fromDate, toDate } = req.body;
    const rows = await reportModel.getSalesByDateRange({ fromDate, toDate });

    res.render('reports/sales-result', {
      title: 'Kết quả báo cáo doanh thu',
      rows,
      fromDate,
      toDate,
    });
  } catch (err) {
    next(err);
  }
};
