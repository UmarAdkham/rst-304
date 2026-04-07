import express from "express";
import cors from "cors";
import { pool } from "./db_conn.js";

const app = express();
app.use(cors());
app.use(express.json());

// API
app.post("/orders", async (req, res) => {
  const { user_id, food_id } = req.body;
  try {
    const userResponse = await fetch(`http://localhost:3003/users/${user_id}`)
    const foodResponse = await fetch(`http://localhost:3001/food/${food_id}`)

    if (userResponse.status == 404 || foodResponse.status == 404) {
      return res.status(400).json({ error: "Invalid user_id or food_id" });
    }

    const result = await pool.query(
      "INSERT INTO orders (user_id, food_id) VALUES ($1, $2) RETURNING *",
      [user_id, food_id],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM orders");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Orders Server is running on port ${PORT}`);
});
