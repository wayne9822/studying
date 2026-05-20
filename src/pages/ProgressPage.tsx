import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BookOpen, Trophy, Calendar, Target, Award, Star, Flame } from 'lucide-react';
import { useStore } from '../store/store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const weeklyData = [
  { day: 'Mon', words: 12, time: 30 },
  { day: 'Tue', words: 8, time: 25 },
  { day: 'Wed', words: 15, time: 40 },
  { day: 'Thu', words: 10, time: 35 },
  { day: 'Fri', words: 18, time: 45 },
  { day: 'Sat', words: 22, time: 50 },
  { day: 'Sun', words: 14, time: 38 },
];

export default function ProgressPage() {
  const navigate = useNavigate();
  const { isLoggedIn, achievements, user, courses } = useStore();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  const completedAchievements = achievements.filter(a => a.unlocked_at !== null);
  const totalWordsLearned = 156;
  const totalHours = user?.total_studied_hours || 48;
  const streak = user?.streak || 7;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learning Progress</h1>
            <p className="text-gray-500">Track your learning journey and achievements</p>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
            <span className="text-sm text-gray-500">Welcome back,</span>
            <span className="ml-2 font-semibold text-indigo-600">{user?.username}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">Words Learned</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {totalWordsLearned}
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">Study Hours</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {totalHours}h
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">Current Streak</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                  {streak}d
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">Achievements</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                  {completedAchievements.length}/{achievements.length}
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-gray-900">Weekly Activity</h2>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="words" name="Words" stroke="#6366F1" strokeWidth={2} />
                  <Line type="monotone" dataKey="time" name="Minutes" stroke="#8B5CF6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-gray-900">Course Progress</h2>
            </div>
            <div className="space-y-4">
              {courses.slice(0, 3).map(course => (
                <div key={course.id}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-900">{course.name}</span>
                    <span className="text-sm text-gray-500">45%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all"
                      style={{ width: '45%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 bg-gray-50 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-all">
              View All Courses
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-yellow-600" />
            <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map(achievement => {
              const isUnlocked = achievement.unlocked_at !== null;
              return (
                <div 
                  key={achievement.id}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    isUnlocked 
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300' 
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    isUnlocked ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gray-200'
                  }`}>
                    {isUnlocked ? (
                      <Star className="w-6 h-6 text-white" />
                    ) : (
                      <Trophy className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div className="text-center">
                    <div className={`font-semibold ${isUnlocked ? 'text-gray-900' : 'text-gray-400'}`}>
                      {achievement.name}
                    </div>
                    <div className={`text-xs ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>
                      {achievement.description}
                    </div>
                  </div>
                  {isUnlocked && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">Keep Going!</h3>
            <p className="text-indigo-100 mb-4">You're making great progress. Complete 3 more lessons this week to unlock a new achievement!</p>
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-all">
              Continue Learning
            </button>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Tips</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                <span className="text-gray-600">Practice 15-30 minutes daily for best results</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                <span className="text-gray-600">Review previously learned words regularly</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                <span className="text-gray-600">Use the speaking feature to practice pronunciation</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
