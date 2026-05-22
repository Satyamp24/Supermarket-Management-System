import pool from "../config/db.js";

export const getCustomers = async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT customer_id AS id, name, phone FROM customer ORDER BY customer_id DESC"
    );
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const createCustomer = async (req, res) => {
  console.log(req.body);

  try {
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const [result] = await pool.query("INSERT INTO customer (name, phone) VALUES (?, ?)", [
      name,
      phone,
    ]);

    return res.status(201).json({
      id: result.insertId,
      name,
      phone,
      message: "Customer created successfully",
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const updateCustomer = async (req, res) => {
  console.log(req.body);

  try {
    const { id } = req.params;
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const [result] = await pool.query(
      "UPDATE customer SET name = ?, phone = ? WHERE customer_id = ?",
      [
      name,
      phone,
      id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.json({ message: "Customer updated successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM customer WHERE customer_id = ?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
