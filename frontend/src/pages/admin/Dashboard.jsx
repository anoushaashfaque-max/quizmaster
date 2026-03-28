import { useState, useEffect } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get("/admin/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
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
          <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <div className="text-3xl font-bold text-indigo-400">{stats?.totalUsers || 0}</div>
              <div className="text-gray-400 mt-2">Total Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <div className="text-3xl font-bold text-emerald-400">{stats?.totalQuizzes || 0}</div>
              <div className="text-gray-400 mt-2">Total Quizzes</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <div className="text-3xl font-bold text-purple-400">{stats?.totalQuestions || 0}</div>
              <div className="text-gray-400 mt-2">Total Questions</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <div className="text-3xl font-bold text-yellow-400">{stats?.totalResults || 0}</div>
              <div className="text-gray-400 mt-2">Total Attempts</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/admin/quizzes" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
              <h2 className="text-xl font-bold text-white mb-2">📚 Manage Quizzes</h2>
              <p className="text-gray-400">Add, edit, or delete quizzes and questions</p>
            </Link>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-2">📊 Recent Results</h2>
              {stats?.recentResults?.length === 0 ? (
                <p className="text-gray-400">No results yet</p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {stats?.recentResults?.map((result, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-3">
                      <p className="text-white text-sm font-medium">{result.user?.name}</p>
                      <p className="text-gray-400 text-xs">{result.quiz?.title}</p>
                      <p className="text-emerald-400 text-sm font-bold mt-1">{result.score}%</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;