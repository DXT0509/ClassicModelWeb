const searchModel = require('../models/searchModel');

exports.getSearchForm = (req, res) => {
  res.render('search/index', {
    title: 'Tìm kiếm nâng cao',
  });
};

exports.postSearchResults = async (req, res, next) => {
  try {
    const { fromDate, toDate, customerNumber, productCode } = req.body;

    const rows = await searchModel.searchOrders({
      fromDate,
      toDate,
      customerNumber,
      productCode,
    });

    res.render('search/results', {
      title: 'Kết quả tìm kiếm',
      rows,
    });
  } catch (err) {
    next(err);
  }
};
