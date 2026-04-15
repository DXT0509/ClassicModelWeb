const knex = require('../config/knex');

exports.getOrdersSummary = async () => {
  const rows = await knex('orders as o')
    .join('customers as c', 'o.customerNumber', 'c.customerNumber')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .select(
      'o.orderNumber',
      'o.orderDate',
      'o.status',
      'c.customerName',
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS orderTotal')
    )
    .groupBy('o.orderNumber', 'o.orderDate', 'o.status', 'c.customerName')
    .orderBy('o.orderDate', 'desc');

  return rows;
};

exports.getSalesByDateRange = async ({ fromDate, toDate }) => {
  const rows = await knex('orders as o')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .select(
      knex.raw('DATE(o.orderDate) AS orderDate'),
      knex.raw('SUM(od.quantityOrdered * od.priceEach) AS revenue')
    )
    .whereBetween('o.orderDate', [fromDate, toDate])
    .groupByRaw('DATE(o.orderDate)')
    .orderBy('orderDate', 'asc');

  return rows;
};
