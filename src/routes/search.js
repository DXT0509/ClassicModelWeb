const express = require('express');
const router = express.Router();

const searchController = require('../controllers/searchController');

// Form tìm kiếm (thời gian, khách hàng, mặt hàng)
router.get('/', searchController.getSearchForm);

// Thực hiện tìm kiếm
router.post('/', searchController.postSearchResults);

module.exports = router;
