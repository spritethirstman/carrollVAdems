import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

// Test database connection
app.get("/api/members", async (req, res) => {
  try {
    const result = await pool.query("SELECT * from members ORDER BY lname, fname");
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ERROR ERROR ERROR!!!" });
  }
});
app.post("/api/addmember", async (req, res) => {
  const { first: fname, last: lname, street, city, zip, email, phone: fone } = req.body;
  const phone = "+1" + fone;
  try {
    const result = await pool.query(
      `
      INSERT INTO MEMBERS 
      (fname, lname, street, city, zip, phone, email)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [fname, lname, street, city, zip, phone, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
