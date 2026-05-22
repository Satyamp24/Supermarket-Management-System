import pool from "../config/db.js";

export const createBill = async (req, res) => {
  console.log(req.body);

  let connection;

  try {
    connection = await pool.getConnection();
    const { customer_id, payment_method, items } = req.body;

    if (!customer_id || !payment_method || !Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Customer, payment method and order items are required" });
    }

    await connection.beginTransaction();

    let totalAmount = 0;

    for (const item of items) {
      const [productRows] = await connection.query(
        "SELECT product_id, name, price, stock FROM product WHERE product_id = ?",
        [item.product_id]
      );

      const product = productRows[0];
      if (!product) {
        throw new Error(`Product not found for ID ${item.product_id}`);
      }

      if (Number(item.quantity) <= 0) {
        throw new Error(`Quantity must be positive for ${product.name}`);
      }

      if (product.stock < Number(item.quantity)) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      totalAmount += Number(product.price) * Number(item.quantity);
    }

    const [employeeRows] = await connection.query(
      "SELECT emp_id FROM employee ORDER BY emp_id ASC LIMIT 1"
    );
    const employeeId = employeeRows[0]?.emp_id || null;

    const [billResult] = await connection.query(
      "INSERT INTO bill (customer_id, emp_id, date, total_amount, status) VALUES (?, ?, CURDATE(), ?, ?)",
      [customer_id, employeeId, totalAmount, "PAID"]
    );

    for (const item of items) {
      const [productRows] = await connection.query(
        "SELECT price FROM product WHERE product_id = ?",
        [item.product_id]
      );
      const lineTotal = Number(productRows[0].price) * Number(item.quantity);

      await connection.query(
        "INSERT INTO bill_items (bill_id, product_id, quantity, total_price) VALUES (?, ?, ?, ?)",
        [billResult.insertId, item.product_id, item.quantity, lineTotal]
      );
    }

    await connection.query(
      "INSERT INTO payment (bill_id, amount, payment_method, payment_date) VALUES (?, ?, ?, CURDATE())",
      [billResult.insertId, totalAmount, payment_method]
    );

    await connection.commit();

    return res.status(201).json({
      id: billResult.insertId,
      total_amount: totalAmount,
      message: "Order created successfully",
    });
  } catch (err) {
    if (connection) {
      await connection.rollback();
    }
    return res.status(500).json({ message: err.message });
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

export const getOrders = async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        b.bill_id AS id,
        b.date AS order_date,
        b.total_amount,
        MAX(pay.payment_method) AS payment_method,
        c.name AS customer_name,
        GROUP_CONCAT(CONCAT(p.name, ' x', bi.quantity) ORDER BY p.name SEPARATOR ', ') AS products,
        SUM(bi.quantity) AS total_quantity
      FROM bill b
      INNER JOIN customer c ON c.customer_id = b.customer_id
      INNER JOIN bill_items bi ON bi.bill_id = b.bill_id
      INNER JOIN product p ON p.product_id = bi.product_id
      LEFT JOIN payment pay ON pay.bill_id = b.bill_id
      GROUP BY b.bill_id, b.date, b.total_amount, c.name
      ORDER BY b.date DESC, b.bill_id DESC
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
