const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'classicmodels',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
  }
);

// Define minimal models used in analytics queries
const Customer = sequelize.define(
  'Customer',
  {
    customerNumber: { type: DataTypes.INTEGER, primaryKey: true },
    customerName: DataTypes.STRING,
  },
  { tableName: 'customers', timestamps: false }
);

const Order = sequelize.define(
  'Order',
  {
    orderNumber: { type: DataTypes.INTEGER, primaryKey: true },
    orderDate: DataTypes.DATE,
    status: DataTypes.STRING,
    customerNumber: DataTypes.INTEGER,
  },
  { tableName: 'orders', timestamps: false }
);

const OrderDetail = sequelize.define(
  'OrderDetail',
  {
    orderNumber: { type: DataTypes.INTEGER, primaryKey: true },
    productCode: { type: DataTypes.STRING, primaryKey: true },
    quantityOrdered: DataTypes.INTEGER,
    priceEach: DataTypes.DECIMAL(10, 2),
  },
  { tableName: 'orderdetails', timestamps: false }
);

const Product = sequelize.define(
  'Product',
  {
    productCode: { type: DataTypes.STRING, primaryKey: true },
    productName: DataTypes.STRING,
  },
  { tableName: 'products', timestamps: false }
);

// Associations
Customer.hasMany(Order, { foreignKey: 'customerNumber' });
Order.belongsTo(Customer, { foreignKey: 'customerNumber' });

Order.hasMany(OrderDetail, { foreignKey: 'orderNumber' });
OrderDetail.belongsTo(Order, { foreignKey: 'orderNumber' });

Product.hasMany(OrderDetail, { foreignKey: 'productCode' });
OrderDetail.belongsTo(Product, { foreignKey: 'productCode' });

module.exports = {
  sequelize,
  Customer,
  Order,
  OrderDetail,
  Product,
};
