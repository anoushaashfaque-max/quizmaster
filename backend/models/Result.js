const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz"
    },
    answers: [{
      question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
      },
      selectedAnswer: Number
    }],
    score: Number,
    total: Number,
    timeTaken: Number,
    completedAt: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model("Result", resultSchema);