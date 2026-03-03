const express = require("express");
const router = express.Router();
const db = require("../db");

// Register
router.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO participants (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
        (err) => {
            if (err) return res.status(400).json({ error: "User exists" });
            res.json({ message: "Registered successfully" });
        }
    );
});

// Login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM participants WHERE email=? AND password=?",
        [email, password],
        (err, results) => {
            if (results.length === 0)
                return res.status(401).json({ error: "Invalid credentials" });

            res.json(results[0]);
        }
    );
});

module.exports = router;