const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

exports.createQuiz = async (req, res) => {
  try {
    const { title, category, timeLimit, questions } = req.body;
    
    const quiz = await Quiz.create({
      title,
      category,
      timeLimit,
      questions: []
    });

    if (questions && questions.length > 0) {
      const createdQuestions = await Question.insertMany(
        questions.map(q => ({ ...q, quiz: quiz._id }))
      );
      
      quiz.questions = createdQuestions.map(q => q._id);
      quiz.totalQuestions = createdQuestions.length;
      await quiz.save();
    }

    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create quiz" });
  }
};

exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ isActive: true }).populate('questions', 'question options');
    res.json(quizzes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch quizzes" });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions', 'question options');
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch quiz" });
  }
};

exports.getQuizQuestions = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json(quiz.questions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch questions" });
  }
};