const Result = require("../models/Result");
const Question = require("../models/Question");
const User = require("../models/User");

exports.saveResult = async (req, res) => {
  try {
    const { quiz, answers, timeTaken, completedAt } = req.body;
    const userId = req.user;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!answers || answers.length === 0) {
      return res.status(400).json({ message: "No answers provided" });
    }

    let correctAnswers = 0;
    const totalQuestions = answers.length;

    for (const answer of answers) {
      const question = await Question.findById(answer.question);
      if (question && question.correctAnswer === answer.selectedAnswer) {
        correctAnswers++;
      }
    }

    const score = Math.round((correctAnswers / totalQuestions) * 100);

    const result = await Result.create({
      user: userId,
      quiz: quiz,
      answers: answers,
      score: score,
      total: totalQuestions,
      timeTaken: timeTaken || 0,
      completedAt: completedAt || new Date()
    });

    await User.findByIdAndUpdate(userId, {
      $inc: { totalScore: score, quizzesTaken: 1 }
    });

    res.status(201).json(result);
  } catch (error) {
    console.error("Error saving result:", error);
    res.status(500).json({ message: "Failed to save result", error: error.message });
  }
};

exports.getUserResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.params.userId })
      .populate('quiz', 'title category')
      .populate('answers.question', 'question')
      .sort('-createdAt');
    
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch results" });
  }
};

exports.getResultById = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate('quiz', 'title category')
      .populate('answers.question', 'question options correctAnswer');
    
    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }
    
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch result" });
  }
};