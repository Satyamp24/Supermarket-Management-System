import pool from "../config/db.js";

export const getProducts = async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.product_id AS id,
        p.name,
        p.price,
        p.stock,
        p.category_id,
        c.name AS category_name
      FROM product p
      LEFT JOIN category c ON c.category_id = p.category_id
      ORDER BY p.product_id DESC
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const createProduct = async (req, res) => {
  console.log(req.body);

  try {
    const { name, price, stock, category_id } = req.body;

    if (!name || price === undefined || stock === undefined || !category_id) {
      return res
        .status(400)
        .json({ message: "Name, price, stock and category are required" });
    }

    const [result] = await pool.query("INSERT INTO product (name, price, stock, category_id) VALUES (?, ?, ?, ?)", [
      name,
      price,
      stock,
      category_id,
    ]);

    return res.status(201).json({
      id: result.insertId,
      message: "Product created successfully",
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM product WHERE product_id = ?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json({ message: "Product deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getInventory = async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.product_id AS id,
        p.name,
        p.stock,
        p.price,
        c.name AS category_name
      FROM product p
      LEFT JOIN category c ON c.category_id = p.category_id
      ORDER BY p.stock ASC, p.name ASC
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
