const knex = require('../config/knex');

// KPI chính
exports.getMainKpis = async () => {
  const [ordersCount] = await knex('orders').count('* as totalOrders');
  const [customersCount] = await knex('customers').count('* as totalCustomers');
  const [revenueRow] = await knex('orderdetails').select(
    knex.raw('SUM(quantityOrdered * priceEach) AS totalRevenue')
  );

  return {
    totalOrders: Number(ordersCount?.totalOrders) || 0,
    totalCustomers: Number(customersCount?.totalCustomers) || 0,
    totalRevenue: Number(revenueRow?.totalRevenue) || 0,
  };
};

// Doanh thu theo tháng
exports.getSalesByMonth = async () => {
  const rows = await knex('orders as o')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .select(
      knex.raw("DATE_FORMAT(o.orderDate, '%Y-%m') AS month"),
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS revenue')
    )
    .groupByRaw("DATE_FORMAT(o.orderDate, '%Y-%m')")
    .orderBy('month', 'asc');

  return rows;
};

// Thống kê theo thời gian (theo ngày)
exports.getStatsByTime = async ({ fromDate, toDate }) => {
  const query = knex('orders as o')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .select(
      'o.orderDate as orderDate',
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS revenue')
    )
    .groupBy('o.orderDate')
    .orderBy('o.orderDate', 'asc');

  if (fromDate && toDate) {
    query.whereBetween('o.orderDate', [fromDate, toDate]);
  }

  const rows = await query;
  return rows;
};

// Thống kê doanh thu theo khách hàng
exports.getStatsByCustomer = async () => {
  const rows = await knex('customers as c')
    .join('orders as o', 'c.customerNumber', 'o.customerNumber')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .select(
      'c.customerNumber',
      'c.customerName',
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS revenue')
    )
    .groupBy('c.customerNumber', 'c.customerName')
    .orderBy('revenue', 'desc');

  return rows;
};

// Thống kê doanh thu theo sản phẩm
exports.getStatsByProduct = async () => {
  const rows = await knex('products as p')
    .join('orderdetails as od', 'p.productCode', 'od.productCode')
    .select(
      'p.productCode',
      'p.productName',
      knex.raw('SUM(od.quantityOrdered) AS totalQuantity'),
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS revenue')
    )
    .groupBy('p.productCode', 'p.productName')
    .orderBy('revenue', 'desc');

  return rows;
};
