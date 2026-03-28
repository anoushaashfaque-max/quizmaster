import { useNavigate } from "react-router-dom";

const QuizCard = ({ quiz }) => {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    navigate(`/quiz/${quiz._id}`);
  };

  // Difficulty colors
  const difficultyColors = {
    Easy: "bg-green-500/20 text-green-400 border-green-500/30",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Hard: "bg-red-500/20 text-red-400 border-red-500/30"
  };

  const difficultyIcons = {
    Easy: "🟢",
    Medium: "🟡",
    Hard: "🔴"
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/15 transition-all duration-300 border border-white/20 hover:border-white/30 transform hover:scale-105 hover:shadow-2xl group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-white text-xl font-bold group-hover:text-indigo-300 transition-colors">
              {quiz?.title || "Untitled Quiz"}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[quiz?.difficulty] || "bg-gray-500/20 text-gray-400"}`}>
                <span>{difficultyIcons[quiz?.difficulty] || "📚"}</span>
                {quiz?.difficulty || "Medium"}
              </span>
              <span className="text-xs text-gray-400">
                {quiz?.category || "General"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
        {quiz?.description || `Test your knowledge in ${quiz?.title}`}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <div className="text-xl font-bold text-indigo-400">{quiz?.totalQuestions || quiz?.questions?.length || 10}</div>
          <div className="text-xs text-gray-400">Questions</div>
        </div>
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <div className="text-xl font-bold text-purple-400">{quiz?.timeLimit || 10}</div>
          <div className="text-xs text-gray-400">Minutes</div>
        </div>
      </div>

      <button
        onClick={handleStartQuiz}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Start Quiz
      </button>
    </div>
  );
};

export default QuizCard;