import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (!location.state) {
      navigate("/dashboard");
      return;
    }

    const { quiz, answers, questions, timeUp } = location.state;
    calculateResults(quiz, answers, questions, timeUp);
  }, [location.state, navigate]);

  const calculateResults = (quiz, answers, questions, timeUp) => {
    let correct = 0;
    let total = questions.length;
    
    const detailedResults = questions.map((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === question.correctAnswer;
      if (isCorrect) correct++;

      return {
        question: question.question,
        userAnswer: userAnswer !== undefined ? question.options[userAnswer] : "Not answered",
        correctAnswer: question.options[question.correctAnswer],
        isCorrect,
        options: question.options
      };
    });

    const score = Math.round((correct / total) * 100);
    const passed = score >= 60;

    setResults({
      quiz,
      score,
      correct,
      total,
      passed,
      timeUp,
      detailedResults
    });
  };

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-4">
            <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-white text-xl">Calculating your results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-white text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Quiz Complete!
            </h1>
            <p className="text-gray-300 text-xl">{results.quiz.title}</p>
          </div>

          {/* Score Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <div className={`inline-flex items-center justify-center w-40 h-40 rounded-full mb-6 shadow-2xl ${
                results.score >= 80 ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                results.score >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                'bg-gradient-to-r from-red-500 to-pink-500'
              }`}>
                <div className="text-center">
                  <span className="text-white text-4xl font-bold block">{results.score}%</span>
                  <span className="text-white/80 text-sm">Score</span>
                </div>
              </div>

              <h3 className={`text-3xl font-bold mb-4 ${
                results.score >= 80 ? 'text-emerald-400' :
                results.score >= 60 ? 'text-yellow-400' :
                'text-red-400'
              }`}>
                {results.score >= 80 ? '🎉 Excellent!' :
                 results.score >= 60 ? '👍 Good Job!' :
                 '💪 Keep Trying!'}
              </h3>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-2xl font-bold text-emerald-400">{results.correct}</div>
                  <div className="text-xs text-gray-400">Correct</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-2xl font-bold text-red-400">{results.total - results.correct}</div>
                  <div className="text-xs text-gray-400">Incorrect</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-2xl font-bold text-indigo-400">{results.total}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="mb-8">
            <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Question Review
            </h3>

            <div className="space-y-4">
              {results.detailedResults.map((result, index) => (
                <div key={index} className={`bg-white/10 backdrop-blur-lg rounded-xl p-6 border-l-4 ${
                  result.isCorrect ? 'border-emerald-500 bg-emerald-500/5' : 'border-red-500 bg-red-500/5'
                }`}>
                  <div className="flex items-start">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                      result.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {result.isCorrect ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-3">
                        Question {index + 1}: {result.question}
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="text-sm">
                            <span className="text-gray-400">Your answer:</span>
                            <span className={`ml-2 font-medium ${result.isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                              {result.userAnswer}
                            </span>
                          </div>
                          {!result.isCorrect && (
                            <div className="text-sm">
                              <span className="text-gray-400">Correct answer:</span>
                              <span className="ml-2 font-medium text-emerald-400">{result.correctAnswer}</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <span className="text-sm text-gray-400">All options:</span>
                          <div className="mt-2 space-y-1">
                            {result.options.map((option, optIndex) => (
                              <div key={optIndex} className={`text-sm px-3 py-1 rounded ${
                                optIndex === result.options.indexOf(result.correctAnswer)
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : optIndex === result.options.indexOf(result.userAnswer) && !result.isCorrect
                                    ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                                    : 'bg-white/5 text-gray-400'
                              }`}>
                                {option}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
            <div className="text-center mb-6">
              <h3 className="text-white text-xl font-semibold mb-2">What would you like to do next?</h3>
              <p className="text-gray-400">Choose your next step in your learning journey</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl border border-white/20 hover:border-white/30 transition-all duration-200 flex items-center justify-center space-x-3 group">
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h2a2 2 0 012 2v2H8V5z" />
                </svg>
                <span>Back to Dashboard</span>
              </Link>
              <button onClick={() => navigate(`/quiz/${results.quiz._id}`)} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 group">
                <svg className="w-5 h-5 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;