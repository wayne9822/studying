import { useNavigate } from 'react-router-dom';
import { BookOpen, TrendingUp, Award, Clock, ChevronRight, Play, Sparkles, Target, Zap } from 'lucide-react';
import { useStore } from '../store/store';
import { languages, levels } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const { user, isLoggedIn, getFilteredCourses, selectLanguage } = useStore();
  const courses = getFilteredCourses();
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full text-indigo-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Learn Any Language, Anytime, Anywhere</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Master New Languages
                <br />
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  with Confidence
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Immerse yourself in interactive language learning. From vocabulary to conversation,
                our platform guides you every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/courses')}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Learning</span>
                </button>
                <button
                  onClick={() => navigate('/courses')}
                  className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all border border-gray-200 flex items-center justify-center gap-2"
                >
                  <span>Explore Courses</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-3xl blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🇺🇸</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">English</h3>
                  <p className="text-sm text-gray-500 mt-1">50+ lessons</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl transition-all mt-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🇯🇵</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Japanese</h3>
                  <p className="text-sm text-gray-500 mt-1">45+ lessons</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🇰🇷</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Korean</h3>
                  <p className="text-sm text-gray-500 mt-1">40+ lessons</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl transition-all -mt-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🇨🇳</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Chinese</h3>
                  <p className="text-sm text-gray-500 mt-1">55+ lessons</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm text-white/80 mt-1">Lessons</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold">50K+</div>
              <div className="text-sm text-white/80 mt-1">Learners</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl p-6 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold">10K+</div>
              <div className="text-sm text-white/80 mt-1">Achievements</div>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-6 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-sm text-white/80 mt-1">Hours of Content</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Choose Your Language</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Select a language to start your learning journey</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  selectLanguage(lang.code);
                  navigate('/courses');
                }}
                className="group bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${lang.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-4xl">{lang.flag}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{lang.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Start learning</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Featured Courses</h2>
              <p className="text-gray-600">Popular courses recommended for you</p>
            </div>
            <button
              onClick={() => navigate('/courses')}
              className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
            >
              <span>View All</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => {
              const lang = languages.find(l => l.code === course.language);
              const level = levels.find(l => l.value === course.level);
              return (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.cover_image}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                        {lang?.flag} {lang?.name}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        course.level === 'beginner' ? 'bg-green-100 text-green-700' :
                        course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {level?.label}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.name}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration_hours}h
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {course.lessons_count} lessons
                        </span>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                        Start
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {isLoggedIn && user && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-8 lg:p-12 text-white">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold mb-2">Continue Your Learning</h2>
                  <p className="text-white/80">Keep up the great work! Your streak is {user.streak} days!</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 rounded-xl px-6 py-3 text-center">
                    <div className="text-3xl font-bold">{user.total_studied_hours}</div>
                    <div className="text-sm text-white/80">Hours Studied</div>
                  </div>
                  <div className="bg-white/20 rounded-xl px-6 py-3 text-center">
                    <div className="text-3xl font-bold flex items-center gap-1">
                      <Zap className="w-6 h-6" />
                      {user.streak}
                    </div>
                    <div className="text-sm text-white/80">Day Streak</div>
                  </div>
                  <button
                    onClick={() => navigate('/courses')}
                    className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <Target className="w-5 h-5" />
                    <span>Continue</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn in 3 simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Choose Your Goal</h3>
              <p className="text-gray-500">Select a language and level that matches your learning objectives.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Practice Daily</h3>
              <p className="text-gray-500">Engage with interactive lessons, quizzes, and speaking exercises.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Track Your Progress</h3>
              <p className="text-gray-500">Monitor your achievements and see your improvement over time.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-lg">🌐</span>
                </div>
                <span className="text-xl font-bold">LinguaFlow</span>
              </div>
              <p className="text-gray-400 text-sm">Learn languages with confidence through interactive lessons and community support.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Languages</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button className="hover:text-white transition-colors">English</button></li>
                <li><button className="hover:text-white transition-colors">Japanese</button></li>
                <li><button className="hover:text-white transition-colors">Korean</button></li>
                <li><button className="hover:text-white transition-colors">Chinese</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button className="hover:text-white transition-colors">Help Center</button></li>
                <li><button className="hover:text-white transition-colors">Blog</button></li>
                <li><button className="hover:text-white transition-colors">Community</button></li>
                <li><button className="hover:text-white transition-colors">API</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button className="hover:text-white transition-colors">About Us</button></li>
                <li><button className="hover:text-white transition-colors">Careers</button></li>
                <li><button className="hover:text-white transition-colors">Terms</button></li>
                <li><button className="hover:text-white transition-colors">Privacy</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 LinguaFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
