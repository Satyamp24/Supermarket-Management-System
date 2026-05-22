import pool from "../config/db.js";

export const getCategories = async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT category_id AS id, name FROM category ORDER BY name ASC"
    );
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const createCategory = async (req, res) => {
  console.log(req.body);

  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const [result] = await pool.query("INSERT INTO category (name) VALUES (?)", [name]);
    return res.status(201).json({
      id: result.insertId,
      name,
      message: "Category created successfully",
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
