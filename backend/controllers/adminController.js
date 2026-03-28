const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const User = require("../models/User");
const Result = require("../models/Result");

// ============ QUIZ MANAGEMENT ============

exports.getAllQuizzesAdmin = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('questions');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createQuizWithQuestions = async (req, res) => {
  try {
    const { title, category, description, difficulty, timeLimit, questions } = req.body;
    
    const quiz = await Quiz.create({
      title,
      category,
      description,
      difficulty,
      timeLimit,
      totalQuestions: questions.length
    });
    
    const createdQuestions = await Question.insertMany(
      questions.map(q => ({
        ...q,
        quiz: quiz._id
      }))
    );
    
    quiz.questions = createdQuestions.map(q => q._id);
    await quiz.save();
    
    res.status(201).json({ quiz, questions: createdQuestions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await Quiz.findByIdAndUpdate(id, req.body, { new: true });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    await Question.deleteMany({ quiz: id });
    await Quiz.findByIdAndDelete(id);
    res.json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ QUESTION MANAGEMENT ============

exports.addQuestion = async (req, res) => {
  try {
    const { quizId } = req.params;
    const question = await Question.create({
      ...req.body,
      quiz: quizId
    });
    
    await Quiz.findByIdAndUpdate(quizId, {
      $push: { questions: question._id },
      $inc: { totalQuestions: 1 }
    });
    
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findByIdAndUpdate(id, req.body, { new: true });
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findById(id);
    await Quiz.findByIdAndUpdate(question.quiz, {
      $pull: { questions: id },
      $inc: { totalQuestions: -1 }
    });
    await Question.findByIdAndDelete(id);
    res.json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ USER MANAGEMENT ============

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ ANALYTICS ============

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalQuestions = await Question.countDocuments();
    const totalResults = await Result.countDocuments();
    
    const avgScore = await Result.aggregate([
      { $group: { _id: null, avg: { $avg: "$score" } } }
    ]);
    
    const recentResults = await Result.find()
      .populate('user', 'name')
      .populate('quiz', 'title')
      .sort('-createdAt')
      .limit(10);
    
    res.json({
      totalUsers,
      totalQuizzes,
      totalQuestions,
      totalResults,
      averageScore: avgScore[0]?.avg || 0,
      recentResults
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuizAnalytics = async (req, res) => {
  try {
    const { id } = req.params;
    const results = await Result.find({ quiz: id });
    
    const totalAttempts = results.length;
    const averageScore = results.reduce((sum, r) => sum + r.score, 0) / totalAttempts || 0;
    const highestScore = Math.max(...results.map(r => r.score), 0);
    const lowestScore = Math.min(...results.map(r => r.score), 100);
    
    res.json({
      totalAttempts,
      averageScore,
      highestScore,
      lowestScore
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};