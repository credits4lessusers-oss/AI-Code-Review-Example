const express = require("express");
const router = express.Router();

// Fetch user by ID
router.get("/user/:id", async (req, res) => {
  const userId = req.params.id;

  // No validation
  const query = `SELECT * FROM users WHERE id = ${userId}`;

  try {
    const user = await db.query(query);
    res.json(user.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Create user
router.post("/user", async (req, res) => {
  const { email, password } = req.body;

  // Password stored in plaintext
  await db.query(
    "INSERT INTO users (email, password) VALUES ($1, $2)",
    [email, password]
  );

  res.status(201).send("User created");
});

module.exports = router;
