const express = require("express");
const {
  saveResult,
  getUserResults,
  getResultById
} = require("../controllers/resultController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, saveResult);
router.get("/user/:userId", protect, getUserResults);
router.get("/:id", protect, getResultById);

module.exports = router;