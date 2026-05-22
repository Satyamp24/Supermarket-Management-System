import pool from "../config/db.js";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const toSqlDate = (date) => date.toISOString().slice(0, 10);

const getRangeConfig = (range) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (range === "30d") {
    const start = new Date(today);
    start.setDate(today.getDate() - 29);
    return { start, end: today };
  }

  if (range === "month") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    return { start, end: today };
  }

  const start = new Date(today);
  start.setDate(today.getDate() - 6);
  return { start, end: today };
};

const buildSalesSeries = async (range = "7d") => {
  const { start, end } = getRangeConfig(range);

  const [rows] = await pool.query(
    `
      SELECT
        DATE(date) AS orderDay,
        SUM(total_amount) AS totalSales
      FROM bill
      WHERE DATE(date) BETWEEN ? AND ?
      GROUP BY DATE(date)
      ORDER BY DATE(date) ASC
    `,
    [toSqlDate(start), toSqlDate(end)]
  );

  const salesByDay = new Map(
    rows.map((row) => [toSqlDate(new Date(row.orderDay)), Number(row.totalSales || 0)])
  );

  const salesOverview = [];

  for (let time = start.getTime(); time <= end.getTime(); time += DAY_IN_MS) {
    const currentDate = new Date(time);
    const key = toSqlDate(currentDate);

    salesOverview.push({
      orderDay: key,
      totalSales: salesByDay.get(key) || 0,
    });
  }

  return {
    salesOverview,
    totalRevenue: salesOverview.reduce((sum, item) => sum + Number(item.totalSales || 0), 0),
    hasSalesData: rows.length > 0,
    range,
  };
};

export const getDashboard = async (req, res) => {
  try {
    const range = req.query.range || "7d";
    const [[customerCount]] = await pool.query("SELECT COUNT(*) AS totalCustomers FROM customer");
    const [[productCount]] = await pool.query("SELECT COUNT(*) AS totalProducts FROM product");
    const [[orderCount]] = await pool.query("SELECT COUNT(*) AS totalOrders FROM bill");
    const salesData = await buildSalesSeries(range);
    const [lowStockRows] = await pool.query(`
      SELECT product_id AS id, name, stock
      FROM product
      WHERE stock < 10
      ORDER BY stock ASC, name ASC
      LIMIT 5
    `);

    return res.json({
      totalCustomers: customerCount.totalCustomers,
      totalProducts: productCount.totalProducts,
      totalOrders: orderCount.totalOrders,
      salesOverview: salesData.salesOverview,
      salesRange: salesData.range,
      salesHasData: salesData.hasSalesData,
      salesTotalRevenue: salesData.totalRevenue,
      lowStock: lowStockRows,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getDashboardSales = async (req, res) => {
  try {
    const range = req.query.range || "7d";
    const salesData = await buildSalesSeries(range);
    return res.json(salesData);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
