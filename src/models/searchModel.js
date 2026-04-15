const knex = require('../config/knex');

exports.searchOrders = async ({ fromDate, toDate, customerNumber, productCode }) => {
  const query = knex('orders as o')
    .join('customers as c', 'o.customerNumber', 'c.customerNumber')
    .join('orderdetails as od', 'o.orderNumber', 'od.orderNumber')
    .join('products as p', 'od.productCode', 'p.productCode')
    .select(
      'o.orderNumber',
      'o.orderDate',
      'o.status',
      'c.customerName',
      'p.productCode',
      'p.productName',
      'od.quantityOrdered',
      'od.priceEach',
      knex.raw('(od.quantityOrdered * od.priceEach) AS lineTotal')
    )
    .orderBy('o.orderDate', 'desc')
    .orderBy('o.orderNumber', 'desc');

  if (fromDate && toDate) {
    query.whereBetween('o.orderDate', [fromDate, toDate]);
  }

  if (customerNumber) {
    query.andWhere('c.customerNumber', customerNumber);
  }

  if (productCode) {
    query.andWhere('p.productCode', productCode);
  }

  const rows = await query;
  return rows;
};
