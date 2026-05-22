import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const createToken = (user) =>
  jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET || "supermarket-secret-key",
    { expiresIn: "7d" }
  );

export const registerAdmin = async (req, res) => {
  console.log(req.body);

  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const [existingUsers] = await pool.query("SELECT id FROM users WHERE username = ?", [username]);
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query("INSERT INTO users (username, password) VALUES (?, ?)", [
      username,
      hashedPassword,
    ]);

    const user = { id: result.insertId, username };
    return res.status(201).json({
      message: "Admin registered successfully",
      token: createToken(user),
      user,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const loginAdmin = async (req, res) => {
  console.log(req.body);

  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const [users] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);
    const user = users[0];

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const storedPassword = user.password || "";
    const isHash = storedPassword.startsWith("$2");
    const isPasswordValid = isHash
      ? await bcrypt.compare(password, storedPassword)
      : password === storedPassword;

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    return res.json({
      message: "Login successful",
      token: createToken(user),
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, username FROM users WHERE id = ?", [req.user.id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }

    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
