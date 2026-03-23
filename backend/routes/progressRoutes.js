const express = require("express");
const router = express.Router();
const Progress = require("../models/Progress");
const protect = require("../middleware/authMiddleware");

router.get("/", protect, async (req, res) => {
  try {
    const progress = await Progress.find({ student: req.user.id });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;