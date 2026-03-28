const express = require("express");
const {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  getQuizQuestions
} = require("../controllers/quizController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", protect, createQuiz);
router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);
router.get("/:id/questions", getQuizQuestions);

module.exports = router;