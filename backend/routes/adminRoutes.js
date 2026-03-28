const express = require("express");
const {
  getAllQuizzesAdmin,
  createQuizWithQuestions,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getDashboardStats,
  getQuizAnalytics
} = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

router.use(protect);
router.use(adminMiddleware);

// Quiz management
router.get("/quizzes", getAllQuizzesAdmin);
router.post("/quizzes", createQuizWithQuestions);
router.put("/quizzes/:id", updateQuiz);
router.delete("/quizzes/:id", deleteQuiz);

// Question management
router.post("/quizzes/:quizId/questions", addQuestion);
router.put("/questions/:id", updateQuestion);
router.delete("/questions/:id", deleteQuestion);

// User management
router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

// Analytics
router.get("/stats", getDashboardStats);
router.get("/quizzes/:id/analytics", getQuizAnalytics);

module.exports = router;