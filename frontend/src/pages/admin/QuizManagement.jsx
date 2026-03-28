import { useState, useEffect } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";

const QuizManagement = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    difficulty: "Medium",
    timeLimit: 10
  });

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const response = await api.get("/admin/quizzes");
      setQuizzes(response.data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingQuiz) {
        // Update quiz
        await api.put(`/admin/quizzes/${editingQuiz._id}`, formData);
      } else {
        // Create new quiz
        await api.post("/admin/quizzes", { ...formData, questions: [] });
      }
      setShowModal(false);
      setEditingQuiz(null);
      setFormData({ title: "", category: "", description: "", difficulty: "Medium", timeLimit: 10 });
      fetchQuizzes();
    } catch (error) {
      console.error("Error saving quiz:", error);
      alert("Failed to save quiz");
    }
  };

  const handleEdit = (quiz) => {
    setEditingQuiz(quiz);
    setFormData({
      title: quiz.title,
      category: quiz.category,
      description: quiz.description || "",
      difficulty: quiz.difficulty,
      timeLimit: quiz.timeLimit
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this quiz? All questions will also be deleted.")) {
      try {
        await api.delete(`/admin/quizzes/${id}`);
        fetchQuizzes();
      } catch (error) {
        console.error("Error deleting quiz:", error);
        alert("Failed to delete quiz");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Quiz Management</h1>
            <button
              onClick={() => {
                setEditingQuiz(null);
                setFormData({ title: "", category: "", description: "", difficulty: "Medium", timeLimit: 10 });
                setShowModal(true);
              }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
            >
              + Add Quiz
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div key={quiz._id} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-indigo-500/50 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-white text-xl font-bold">{quiz.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    quiz.difficulty === "Easy" ? "bg-green-500/20 text-green-400" :
                    quiz.difficulty === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-red-500/20 text-red-400"
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{quiz.category}</p>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{quiz.description || "No description"}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-indigo-400 text-sm">📝 {quiz.totalQuestions} questions</span>
                  <span className="text-purple-400 text-sm">⏱️ {quiz.timeLimit} min</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(quiz)}
                    className="flex-1 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 px-3 py-2 rounded-lg text-sm transition-all"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(quiz._id)}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-3 py-2 rounded-lg text-sm transition-all"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for Add/Edit Quiz */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-white text-2xl font-bold mb-4">{editingQuiz ? "Edit Quiz" : "Create New Quiz"}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="text-gray-300 text-sm block mb-2">Quiz Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="text-gray-300 text-sm block mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="text-gray-300 text-sm block mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  rows="3"
                />
              </div>
              <div className="mb-4">
                <label className="text-gray-300 text-sm block mb-2">Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="text-gray-300 text-sm block mb-2">Time Limit (minutes)</label>
                <input
                  type="number"
                  value={formData.timeLimit}
                  onChange={(e) => setFormData({ ...formData, timeLimit: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                  {editingQuiz ? "Update" : "Create"}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizManagement;