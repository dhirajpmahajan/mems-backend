const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all events
router.get("/", (req, res) => {
    db.query("SELECT * FROM events", (err, results) => {
        res.json(results);
    });
});

module.exports = router;